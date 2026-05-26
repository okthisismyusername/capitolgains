/**
 * Polygon.io API client
 * Docs: https://polygon.io/docs/stocks
 *
 * Free tier: unlimited historical data, 5 calls/min
 * We use the daily open/close endpoint for precise closing prices
 */

const BASE = "https://api.polygon.io";
const KEY = process.env.POLYGON_API_KEY!;

export interface DailyBar {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

/**
 * Get the closing price for a ticker on a specific date.
 * Automatically skips to the next trading day if the date is a weekend/holiday.
 */
export async function getClosingPrice(
  ticker: string,
  date: string // "YYYY-MM-DD"
): Promise<number | null> {
  const url = `${BASE}/v1/open-close/${ticker}/${date}?adjusted=true&apiKey=${KEY}`;
  const res = await fetch(url, { next: { revalidate: 86400 } }); // cache 24h (prices don't change)

  if (res.status === 404) {
    // Market was closed that day — try next 4 calendar days
    for (let i = 1; i <= 4; i++) {
      const nextDate = offsetDate(date, i);
      const retry = await fetch(
        `${BASE}/v1/open-close/${ticker}/${nextDate}?adjusted=true&apiKey=${KEY}`,
        { next: { revalidate: 86400 } }
      );
      if (retry.ok) {
        const data = await retry.json();
        return data.close ?? null;
      }
    }
    return null;
  }

  if (!res.ok) {
    console.error(`Polygon error for ${ticker} on ${date}: ${res.status}`);
    return null;
  }

  const data = await res.json();
  return data.close ?? null;
}

/**
 * Batch-fetch closing prices for multiple tickers on the same date.
 * Polygon free tier = 5 req/min — we add a small delay between calls.
 */
export async function batchGetClosingPrices(
  trades: Array<{ ticker: string; date: string }>,
  delayMs = 250
): Promise<Map<string, number | null>> {
  const results = new Map<string, number | null>();

  for (const { ticker, date } of trades) {
    const key = `${ticker}:${date}`;
    if (!results.has(key)) {
      results.set(key, await getClosingPrice(ticker, date));
      if (delayMs > 0) await sleep(delayMs);
    }
  }

  return results;
}

/**
 * Calculate P&L for a trade given buy + exit prices and invested amount.
 */
export function calcPnl(
  tradeType: string,
  buyPrice: number,
  exitPrice: number,
  amountMid: number
): { pnl: number; pnlPct: number } {
  const shares = amountMid / buyPrice;
  const isSell = tradeType.toLowerCase().includes("sale");

  // For "Sell" disclosures we infer they were holding and then sold —
  // we treat it as a short from that price
  const pnlPct = isSell
    ? (buyPrice - exitPrice) / buyPrice  // short: profit if price drops
    : (exitPrice - buyPrice) / buyPrice; // long: profit if price rises

  return {
    pnl: shares * (exitPrice - buyPrice) * (isSell ? -1 : 1),
    pnlPct: pnlPct * 100,
  };
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function offsetDate(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
