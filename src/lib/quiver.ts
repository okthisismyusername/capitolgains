const BASE = "https://finnhub.io/api/v1";
const KEY = process.env.FINNHUB_API_KEY!;

const SWEEP_TICKERS = [
  "AAPL","MSFT","AMZN","GOOGL","META","NVDA","TSLA","AMD","INTC",
  "JPM","BAC","GS","XOM","CVX","LMT","RTX","BA","PFE","JNJ","SPY",
];

export interface QuiverTrade {
  Date: string; Filed: string; Ticker: string; Representative: string;
  Transaction: string; Range: string; House: string; Party: string; State: string;
}

const RANGE_MIDPOINTS: Record<string, [number, number]> = {
  "$1 - $1,000": [1,1000], "$1,001 - $15,000": [1001,15000],
  "$15,001 - $50,000": [15001,50000], "$50,001 - $100,000": [50001,100000],
  "$100,001 - $250,000": [100001,250000], "$250,001 - $500,000": [250001,500000],
  "$500,001 - $1,000,000": [500001,1000000], "$1,000,001 - $5,000,000": [1000001,5000000],
  "Over $5,000,000": [5000001,10000000],
};

export function parseRange(range: string) {
  const bounds = RANGE_MIDPOINTS[range.trim()];
  if (bounds) return { min: bounds[0], max: bounds[1], mid: (bounds[0]+bounds[1])/2 };
  const nums = range.replace(/[$,]/g,"").match(/[\d.]+/g)?.map(Number) ?? [0];
  const min = nums[0]??0; const max = nums[1]??min;
  return { min, max, mid: (min+max)/2 };
}

export function parseParty(_party: string) { return "U"; }

export function tradeId(t: QuiverTrade) {
  return `${t.Representative}-${t.Ticker}-${t.Date}-${t.Transaction}`
    .toLowerCase().replace(/[^a-z0-9-]/g,"-");
}

function todayStr() { return new Date().toISOString().slice(0,10); }
function offsetDate(d: string, days: number) {
  const dt = new Date(d); dt.setUTCDate(dt.getUTCDate()+days);
  return dt.toISOString().slice(0,10);
}
function sleep(ms: number) { return new Promise(r=>setTimeout(r,ms)); }

export async function fetchTradesForTicker(ticker: string, from: string, to: string): Promise<QuiverTrade[]> {
  const url = `${BASE}/stock/congressional-trading?symbol=${encodeURIComponent(ticker)}&from=${from}&to=${to}&token=${KEY}`;
  const res = await fetch(url, { headers: { "X-Finnhub-Token": KEY }, next: { revalidate: 3600 } } as any);
  if (res.status === 429) { await sleep(1000); return fetchTradesForTicker(ticker, from, to); }
  if (!res.ok) throw new Error(`Finnhub error ${res.status} for ${ticker}: ${await res.text()}`);
  const json = await res.json();
  return (json.data ?? []).map((t: any) => ({
    Date: t.transactionDate, Filed: t.filingDate, Ticker: t.symbol,
    Representative: t.name,
    Transaction: t.transaction === "Buy" ? "Purchase" : "Sale (Full)",
    Range: t.amount ?? "$1,001 - $15,000",
    House: "Unknown", Party: "Unknown", State: "Unknown",
  }));
}

export async function fetchRecentTrades(daysBack = 90): Promise<QuiverTrade[]> {
  const to = todayStr(); const from = offsetDate(to, -daysBack);
  const results = await Promise.allSettled(SWEEP_TICKERS.map(t => fetchTradesForTicker(t, from, to)));
  const seen = new Set<string>(); const trades: QuiverTrade[] = [];
  for (const r of results) {
    if (r.status !== "fulfilled") continue;
    for (const t of r.value) { const id = tradeId(t); if (!seen.has(id)) { seen.add(id); trades.push(t); } }
  }
  return trades.sort((a,b) => new Date(b.Date).getTime() - new Date(a.Date).getTime());
}

export async function fetchTradesForPolitician(name: string): Promise<QuiverTrade[]> {
  const all = await fetchRecentTrades(365);
  return all.filter(t => t.Representative.toLowerCase().includes(name.toLowerCase()));
}