/**
 * /api/sync — Daily cron job
 *
 * Runs every day at 6am UTC (configured in vercel.json).
 * Secured with CRON_SECRET so only Vercel can trigger it.
 *
 * Steps:
 *  1. Fetch new trade disclosures from Quiver Quant
 *  2. Upsert them into Supabase
 *  3. For trades whose exit date has passed, fetch exit prices from Polygon
 *  4. Calculate P&L and store results
 *  5. At month boundaries, run ranking + pool update
 */

import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";
import { fetchRecentTrades, parseRange, parseParty, tradeId } from "@/lib/quiver";
import { getClosingPrice, calcPnl } from "@/lib/polygon";
import { rankAndWeight, updatePool, monthKey, equalWeights } from "@/lib/simulation";

const HOLD_DAYS = parseInt(process.env.HOLD_DAYS ?? "30");
const STARTING_POOL = parseFloat(process.env.STARTING_POOL ?? "50");

export async function GET(req: NextRequest) {
  // Verify this is a legitimate cron call (or a manual trigger with the secret)
  const auth = req.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getServiceClient();
  const log: string[] = [];

  try {
    // ── Step 1: Fetch new disclosures ──────────────────────────────────────
    log.push("Fetching Quiver trades...");
    const rawTrades = await fetchRecentTrades();
    log.push(`Got ${rawTrades.length} disclosures from Quiver`);

    // ── Step 2: Upsert politicians + trades ────────────────────────────────
    const politicianMap = new Map<string, string>(); // name → id

    for (const t of rawTrades) {
      // Normalize politician ID
      const polId = t.Representative.toLowerCase().replace(/[^a-z ]/g, "").replace(/ +/g, "-");
      politicianMap.set(t.Representative, polId);

      // Upsert politician
      await db.from("politicians").upsert(
        {
          id: polId,
          name: t.Representative,
          party: parseParty(t.Party),
          state: t.State,
          chamber: t.House,
        },
        { onConflict: "id" }
      );

      // Parse amount range
      const { min, max, mid } = parseRange(t.Range);
      const id = tradeId(t);

      // Upsert trade (skip if already exists with prices)
      const { data: existing } = await db
        .from("trades")
        .select("id, price_fetched")
        .eq("id", id)
        .single();

      if (!existing) {
        await db.from("trades").insert({
          id,
          politician_id: polId,
          politician_name: t.Representative,
          ticker: t.Ticker,
          trade_type: t.Transaction,
          trade_date: t.Date,
          filed_date: t.Filed,
          amount_min: min,
          amount_max: max,
          amount_mid: mid,
          price_fetched: false,
        });
      }
    }

    log.push(`Upserted ${politicianMap.size} politicians`);

    // ── Step 3: Fetch prices for trades whose exit date has passed ─────────
    const today = new Date();
    const todayStr = today.toISOString().slice(0, 10);

    const { data: unpriced } = await db
      .from("trades")
      .select("*")
      .eq("price_fetched", false)
      .limit(50); // batch limit to stay within Polygon's rate limit

    log.push(`Found ${unpriced?.length ?? 0} trades needing prices`);

    let pricedCount = 0;
    for (const trade of unpriced ?? []) {
      // Calculate the target exit date
      const tradeDate = new Date(trade.trade_date);
      const exitDate = new Date(tradeDate);
      exitDate.setUTCDate(exitDate.getUTCDate() + HOLD_DAYS);
      const exitDateStr = exitDate.toISOString().slice(0, 10);

      // Don't price until exit date has passed
      if (exitDateStr > todayStr) continue;

      // Fetch buy + exit price
      const [buyPrice, exitPrice] = await Promise.all([
        getClosingPrice(trade.ticker, trade.trade_date),
        getClosingPrice(trade.ticker, exitDateStr),
      ]);

      if (buyPrice === null || exitPrice === null) {
        console.warn(`Could not get prices for ${trade.ticker} (${trade.id})`);
        continue;
      }

      const { pnl, pnlPct } = calcPnl(
        trade.trade_type,
        buyPrice,
        exitPrice,
        trade.amount_mid
      );

      await db
        .from("trades")
        .update({
          buy_price: buyPrice,
          exit_price: exitPrice,
          exit_date: exitDateStr,
          pnl,
          pnl_pct: pnlPct,
          price_fetched: true,
        })
        .eq("id", trade.id);

      pricedCount++;

      // Small delay to respect Polygon's 5 req/min free limit
      await sleep(300);
    }

    log.push(`Priced ${pricedCount} trades`);

    // ── Step 4: Monthly rollup (runs if we crossed a month boundary) ───────
    const currentMonth = monthKey(today);
    const prevMonthKey = prevMonth(currentMonth);

    // Check if we already have results for last month
    const { data: existingMonthly } = await db
      .from("monthly_results")
      .select("id")
      .eq("month", prevMonthKey)
      .limit(1);

    if (!existingMonthly || existingMonthly.length === 0) {
      log.push(`Running monthly rollup for ${prevMonthKey}...`);
      await runMonthlyRollup(db, prevMonthKey, log);
    }

    return NextResponse.json({ ok: true, log });
  } catch (err: any) {
    console.error("Sync error:", err);
    return NextResponse.json({ ok: false, error: err.message, log }, { status: 500 });
  }
}

async function runMonthlyRollup(db: any, month: string, log: string[]) {
  // Get all trades that exited during this month
  const { data: monthTrades } = await db
    .from("trades")
    .select("*")
    .gte("exit_date", `${month}-01`)
    .lt("exit_date", `${month}-31`)
    .eq("price_fetched", true);

  if (!monthTrades || monthTrades.length === 0) {
    log.push(`No completed trades for ${month}`);
    return;
  }

  // Aggregate P&L per politician
  const pnlByPol = new Map<string, { name: string; pnl: number; count: number }>();
  for (const t of monthTrades) {
    const existing = pnlByPol.get(t.politician_id) ?? {
      name: t.politician_name,
      pnl: 0,
      count: 0,
    };
    existing.pnl += t.pnl ?? 0;
    existing.count += 1;
    pnlByPol.set(t.politician_id, existing);
  }

  // Get current pool value
  const { data: lastPool } = await db
    .from("pool_history")
    .select("pool_value")
    .order("month", { ascending: false })
    .limit(1)
    .single();

  const currentPool = lastPool?.pool_value ?? STARTING_POOL;

  // Build results array for ranking
  const results = Array.from(pnlByPol.entries()).map(([id, v]) => ({
    politicianId: id,
    politicianName: v.name,
    monthPnl: v.pnl,
    tradePnls: [],
  }));

  const ranked = rankAndWeight(results, currentPool);

  // Compute scaled P&L for pool update (normalize to pool size)
  const scaledTrades = monthTrades.map((t: any) => ({
    politicianId: t.politician_id,
    pnlPct: t.pnl_pct ?? 0,
    weight: 1 / (pnlByPol.get(t.politician_id)?.count ?? 1),
  }));

  const newPool = updatePool(currentPool, ranked, scaledTrades);
  const delta = newPool - currentPool;

  // Write monthly results
  for (const r of ranked) {
    await db.from("monthly_results").upsert(
      {
        month,
        politician_id: r.politicianId,
        politician_name: r.politicianName,
        total_pnl: r.monthPnl,
        trade_count: pnlByPol.get(r.politicianId)?.count ?? 0,
        rank: r.rank,
        weight: r.weight,
        allocation: r.allocation,
      },
      { onConflict: "month,politician_id" }
    );
  }

  // Write pool history
  await db.from("pool_history").upsert(
    { month, pool_value: newPool, delta },
    { onConflict: "month" }
  );

  log.push(
    `Month ${month}: ${ranked.length} politicians ranked. Pool: $${currentPool.toFixed(2)} → $${newPool.toFixed(2)} (${delta >= 0 ? "+" : ""}${delta.toFixed(2)})`
  );
}

function prevMonth(month: string): string {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 2, 1);
  return d.toISOString().slice(0, 7);
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
