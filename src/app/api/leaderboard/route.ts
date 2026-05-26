/**
 * /api/leaderboard — Returns current rankings, pool value, and trade history
 * Called by the frontend on page load and polled every 60s
 */

import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const [rankingsRes, poolRes, recentTradesRes] = await Promise.all([
    // Latest monthly rankings
    supabase
      .from("monthly_results")
      .select("*")
      .order("month", { ascending: false })
      .order("rank", { ascending: true })
      .limit(100),

    // Pool history (all months)
    supabase
      .from("pool_history")
      .select("*")
      .order("month", { ascending: true }),

    // 20 most recent priced trades for the feed
    supabase
      .from("trades")
      .select("politician_name, ticker, trade_type, trade_date, exit_date, pnl, pnl_pct, amount_mid")
      .eq("price_fetched", true)
      .order("exit_date", { ascending: false })
      .limit(20),
  ]);

  // Group monthly results by politician for cumulative stats
  const byPolitician = new Map<string, any>();
  for (const row of rankingsRes.data ?? []) {
    if (!byPolitician.has(row.politician_id)) {
      byPolitician.set(row.politician_id, {
        id: row.politician_id,
        name: row.politician_name,
        latestRank: row.rank,
        latestWeight: row.weight,
        latestAllocation: row.allocation,
        cumulativePnl: 0,
        months: [],
      });
    }
    const pol = byPolitician.get(row.politician_id)!;
    pol.cumulativePnl += row.total_pnl;
    pol.months.push({ month: row.month, pnl: row.total_pnl, rank: row.rank });
  }

  const politicians = Array.from(byPolitician.values()).sort(
    (a, b) => a.latestRank - b.latestRank
  );

  // Current pool value
  const poolHistory = poolRes.data ?? [];
  const currentPool =
    poolHistory.length > 0
      ? poolHistory[poolHistory.length - 1].pool_value
      : parseFloat(process.env.STARTING_POOL ?? "50");

  return NextResponse.json(
    {
      politicians,
      poolHistory: poolHistory.map((p) => ({
        month: p.month,
        value: p.pool_value,
        delta: p.delta,
      })),
      currentPool,
      recentTrades: recentTradesRes.data ?? [],
    },
    {
      headers: {
        "Cache-Control": "s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
