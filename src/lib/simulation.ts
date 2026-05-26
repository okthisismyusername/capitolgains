/**
 * Ranking & weighting engine
 *
 * After each month closes:
 *  1. Aggregate P&L per politician for that month
 *  2. Rank them highest → lowest
 *  3. Assign pool-weighted allocations for next month
 *     (rank 1 gets the largest slice, rank N gets the smallest)
 */

export interface PoliticianResult {
  politicianId: string;
  politicianName: string;
  monthPnl: number;
  tradePnls: number[];
}

export interface RankedResult extends PoliticianResult {
  rank: number;
  weight: number;        // 0–1, sums to 1 across all politicians
  allocation: number;    // dollars from pool for next month
}

/**
 * Rank politicians by their P&L for the period.
 * Weight formula: linear decay — rank 1 gets (N) units, rank 2 gets (N-1), ... rank N gets 1.
 * This ensures everyone stays in the game while heavily rewarding top performers.
 */
export function rankAndWeight(
  results: PoliticianResult[],
  poolSize: number
): RankedResult[] {
  const sorted = [...results].sort((a, b) => b.monthPnl - a.monthPnl);
  const n = sorted.length;
  const totalUnits = (n * (n + 1)) / 2; // sum of 1..N

  return sorted.map((r, i) => {
    const rank = i + 1;
    const units = n - rank + 1;            // rank 1 → N units, rank N → 1 unit
    const weight = units / totalUnits;
    return {
      ...r,
      rank,
      weight,
      allocation: poolSize * weight,
    };
  });
}

/**
 * Calculate the new pool value after a month of trades.
 * Pool grows/shrinks by the sum of all P&L (normalized to the pool size).
 *
 * Because disclosed amounts are in millions and our pool is $50,
 * we scale each trade's P&L by (allocation / amountMid) so the
 * simulation stays proportional to the pool rather than the real dollars.
 */
export function updatePool(
  currentPool: number,
  ranked: RankedResult[],
  tradeResults: Array<{
    politicianId: string;
    pnlPct: number;    // percentage return on this trade
    weight: number;    // fraction of politician's allocation used for this trade
  }>
): number {
  let newPool = currentPool;

  for (const trade of tradeResults) {
    const politician = ranked.find((r) => r.politicianId === trade.politicianId);
    if (!politician) continue;

    const tradeAllocation = politician.allocation * trade.weight;
    const dollarPnl = tradeAllocation * (trade.pnlPct / 100);
    newPool += dollarPnl;
  }

  return Math.max(newPool, 0.01); // floor at 1 cent
}

/**
 * Format a month key from a Date.
 * e.g. new Date("2024-03-15") → "2024-03"
 */
export function monthKey(date: Date): string {
  return date.toISOString().slice(0, 7);
}

/**
 * Get the previous month key.
 * e.g. "2024-03" → "2024-02"
 */
export function prevMonth(month: string): string {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 2, 1);
  return d.toISOString().slice(0, 7);
}

/**
 * Get equal weights for initialization (month 0 before any trades close).
 */
export function equalWeights(
  politicians: Array<{ id: string; name: string }>,
  poolSize: number
): RankedResult[] {
  const n = politicians.length;
  return politicians.map((p, i) => ({
    politicianId: p.id,
    politicianName: p.name,
    monthPnl: 0,
    tradePnls: [],
    rank: i + 1,
    weight: 1 / n,
    allocation: poolSize / n,
  }));
}
