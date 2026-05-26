module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/capitol-gains/src/lib/supabase.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getServiceClient",
    ()=>getServiceClient,
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/capitol-gains/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(("TURBOPACK compile-time value", "https://yyvmcgyrlrullblwbkgh.supabase.co"), ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5dm1jZ3lybHJ1bGxibHdia2doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwMDAzODgsImV4cCI6MjA5MjU3NjM4OH0.GgYLAUYtlkH0xTtP8KnrHscdPyeGBsm-P17o87UAbdw"));
function getServiceClient() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(("TURBOPACK compile-time value", "https://yyvmcgyrlrullblwbkgh.supabase.co"), process.env.SUPABASE_SERVICE_ROLE_KEY);
}
}),
"[project]/capitol-gains/src/lib/quiver.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchRecentTrades",
    ()=>fetchRecentTrades,
    "fetchTradesForPolitician",
    ()=>fetchTradesForPolitician,
    "fetchTradesForTicker",
    ()=>fetchTradesForTicker,
    "parseParty",
    ()=>parseParty,
    "parseRange",
    ()=>parseRange,
    "tradeId",
    ()=>tradeId
]);
const BASE = "https://finnhub.io/api/v1";
const KEY = process.env.FINNHUB_API_KEY;
const SWEEP_TICKERS = [
    "AAPL",
    "MSFT",
    "AMZN",
    "GOOGL",
    "META",
    "NVDA",
    "TSLA",
    "AMD",
    "INTC",
    "JPM",
    "BAC",
    "GS",
    "XOM",
    "CVX",
    "LMT",
    "RTX",
    "BA",
    "PFE",
    "JNJ",
    "SPY"
];
const RANGE_MIDPOINTS = {
    "$1 - $1,000": [
        1,
        1000
    ],
    "$1,001 - $15,000": [
        1001,
        15000
    ],
    "$15,001 - $50,000": [
        15001,
        50000
    ],
    "$50,001 - $100,000": [
        50001,
        100000
    ],
    "$100,001 - $250,000": [
        100001,
        250000
    ],
    "$250,001 - $500,000": [
        250001,
        500000
    ],
    "$500,001 - $1,000,000": [
        500001,
        1000000
    ],
    "$1,000,001 - $5,000,000": [
        1000001,
        5000000
    ],
    "Over $5,000,000": [
        5000001,
        10000000
    ]
};
function parseRange(range) {
    const bounds = RANGE_MIDPOINTS[range.trim()];
    if (bounds) return {
        min: bounds[0],
        max: bounds[1],
        mid: (bounds[0] + bounds[1]) / 2
    };
    const nums = range.replace(/[$,]/g, "").match(/[\d.]+/g)?.map(Number) ?? [
        0
    ];
    const min = nums[0] ?? 0;
    const max = nums[1] ?? min;
    return {
        min,
        max,
        mid: (min + max) / 2
    };
}
function parseParty(_party) {
    return "U";
}
function tradeId(t) {
    return `${t.Representative}-${t.Ticker}-${t.Date}-${t.Transaction}`.toLowerCase().replace(/[^a-z0-9-]/g, "-");
}
function todayStr() {
    return new Date().toISOString().slice(0, 10);
}
function offsetDate(d, days) {
    const dt = new Date(d);
    dt.setUTCDate(dt.getUTCDate() + days);
    return dt.toISOString().slice(0, 10);
}
function sleep(ms) {
    return new Promise((r)=>setTimeout(r, ms));
}
async function fetchTradesForTicker(ticker, from, to) {
    const url = `${BASE}/stock/congressional-trading?symbol=${encodeURIComponent(ticker)}&from=${from}&to=${to}&token=${KEY}`;
    const res = await fetch(url, {
        headers: {
            "X-Finnhub-Token": KEY
        },
        next: {
            revalidate: 3600
        }
    });
    if (res.status === 429) {
        await sleep(1000);
        return fetchTradesForTicker(ticker, from, to);
    }
    if (!res.ok) throw new Error(`Finnhub error ${res.status} for ${ticker}: ${await res.text()}`);
    const json = await res.json();
    return (json.data ?? []).map((t)=>({
            Date: t.transactionDate,
            Filed: t.filingDate,
            Ticker: t.symbol,
            Representative: t.name,
            Transaction: t.transaction === "Buy" ? "Purchase" : "Sale (Full)",
            Range: t.amount ?? "$1,001 - $15,000",
            House: "Unknown",
            Party: "Unknown",
            State: "Unknown"
        }));
}
async function fetchRecentTrades(daysBack = 90) {
    const to = todayStr();
    const from = offsetDate(to, -daysBack);
    const results = await Promise.allSettled(SWEEP_TICKERS.map((t)=>fetchTradesForTicker(t, from, to)));
    const seen = new Set();
    const trades = [];
    for (const r of results){
        if (r.status !== "fulfilled") continue;
        for (const t of r.value){
            const id = tradeId(t);
            if (!seen.has(id)) {
                seen.add(id);
                trades.push(t);
            }
        }
    }
    return trades.sort((a, b)=>new Date(b.Date).getTime() - new Date(a.Date).getTime());
}
async function fetchTradesForPolitician(name) {
    const all = await fetchRecentTrades(365);
    return all.filter((t)=>t.Representative.toLowerCase().includes(name.toLowerCase()));
}
}),
"[project]/capitol-gains/src/lib/polygon.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "batchGetClosingPrices",
    ()=>batchGetClosingPrices,
    "calcPnl",
    ()=>calcPnl,
    "getClosingPrice",
    ()=>getClosingPrice
]);
/**
 * Polygon.io API client
 * Docs: https://polygon.io/docs/stocks
 *
 * Free tier: unlimited historical data, 5 calls/min
 * We use the daily open/close endpoint for precise closing prices
 */ const BASE = "https://api.polygon.io";
const KEY = process.env.POLYGON_API_KEY;
async function getClosingPrice(ticker, date// "YYYY-MM-DD"
) {
    const url = `${BASE}/v1/open-close/${ticker}/${date}?adjusted=true&apiKey=${KEY}`;
    const res = await fetch(url, {
        next: {
            revalidate: 86400
        }
    }); // cache 24h (prices don't change)
    if (res.status === 404) {
        // Market was closed that day — try next 4 calendar days
        for(let i = 1; i <= 4; i++){
            const nextDate = offsetDate(date, i);
            const retry = await fetch(`${BASE}/v1/open-close/${ticker}/${nextDate}?adjusted=true&apiKey=${KEY}`, {
                next: {
                    revalidate: 86400
                }
            });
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
async function batchGetClosingPrices(trades, delayMs = 250) {
    const results = new Map();
    for (const { ticker, date } of trades){
        const key = `${ticker}:${date}`;
        if (!results.has(key)) {
            results.set(key, await getClosingPrice(ticker, date));
            if (delayMs > 0) await sleep(delayMs);
        }
    }
    return results;
}
function calcPnl(tradeType, buyPrice, exitPrice, amountMid) {
    const shares = amountMid / buyPrice;
    const isSell = tradeType.toLowerCase().includes("sale");
    // For "Sell" disclosures we infer they were holding and then sold —
    // we treat it as a short from that price
    const pnlPct = isSell ? (buyPrice - exitPrice) / buyPrice // short: profit if price drops
     : (exitPrice - buyPrice) / buyPrice; // long: profit if price rises
    return {
        pnl: shares * (exitPrice - buyPrice) * (isSell ? -1 : 1),
        pnlPct: pnlPct * 100
    };
}
// ── Helpers ──────────────────────────────────────────────────────────────────
function offsetDate(dateStr, days) {
    const d = new Date(dateStr);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
}
function sleep(ms) {
    return new Promise((r)=>setTimeout(r, ms));
}
}),
"[project]/capitol-gains/src/lib/simulation.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Ranking & weighting engine
 *
 * After each month closes:
 *  1. Aggregate P&L per politician for that month
 *  2. Rank them highest → lowest
 *  3. Assign pool-weighted allocations for next month
 *     (rank 1 gets the largest slice, rank N gets the smallest)
 */ __turbopack_context__.s([
    "equalWeights",
    ()=>equalWeights,
    "monthKey",
    ()=>monthKey,
    "prevMonth",
    ()=>prevMonth,
    "rankAndWeight",
    ()=>rankAndWeight,
    "updatePool",
    ()=>updatePool
]);
function rankAndWeight(results, poolSize) {
    const sorted = [
        ...results
    ].sort((a, b)=>b.monthPnl - a.monthPnl);
    const n = sorted.length;
    const totalUnits = n * (n + 1) / 2; // sum of 1..N
    return sorted.map((r, i)=>{
        const rank = i + 1;
        const units = n - rank + 1; // rank 1 → N units, rank N → 1 unit
        const weight = units / totalUnits;
        return {
            ...r,
            rank,
            weight,
            allocation: poolSize * weight
        };
    });
}
function updatePool(currentPool, ranked, tradeResults) {
    let newPool = currentPool;
    for (const trade of tradeResults){
        const politician = ranked.find((r)=>r.politicianId === trade.politicianId);
        if (!politician) continue;
        const tradeAllocation = politician.allocation * trade.weight;
        const dollarPnl = tradeAllocation * (trade.pnlPct / 100);
        newPool += dollarPnl;
    }
    return Math.max(newPool, 0.01); // floor at 1 cent
}
function monthKey(date) {
    return date.toISOString().slice(0, 7);
}
function prevMonth(month) {
    const [y, m] = month.split("-").map(Number);
    const d = new Date(y, m - 2, 1);
    return d.toISOString().slice(0, 7);
}
function equalWeights(politicians, poolSize) {
    const n = politicians.length;
    return politicians.map((p, i)=>({
            politicianId: p.id,
            politicianName: p.name,
            monthPnl: 0,
            tradePnls: [],
            rank: i + 1,
            weight: 1 / n,
            allocation: poolSize / n
        }));
}
}),
"[project]/capitol-gains/src/app/api/sync/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/capitol-gains/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/capitol-gains/src/lib/supabase.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$quiver$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/capitol-gains/src/lib/quiver.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$polygon$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/capitol-gains/src/lib/polygon.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$simulation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/capitol-gains/src/lib/simulation.ts [app-route] (ecmascript)");
;
;
;
;
;
const HOLD_DAYS = parseInt(process.env.HOLD_DAYS ?? "30");
const STARTING_POOL = parseFloat(process.env.STARTING_POOL ?? "50");
async function GET(req) {
    // Verify this is a legitimate cron call (or a manual trigger with the secret)
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Unauthorized"
        }, {
            status: 401
        });
    }
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServiceClient"])();
    const log = [];
    try {
        // ── Step 1: Fetch new disclosures ──────────────────────────────────────
        log.push("Fetching Quiver trades...");
        const rawTrades = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$quiver$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchRecentTrades"])();
        log.push(`Got ${rawTrades.length} disclosures from Quiver`);
        // ── Step 2: Upsert politicians + trades ────────────────────────────────
        const politicianMap = new Map(); // name → id
        for (const t of rawTrades){
            // Normalize politician ID
            const polId = t.Representative.toLowerCase().replace(/[^a-z ]/g, "").replace(/ +/g, "-");
            politicianMap.set(t.Representative, polId);
            // Upsert politician
            await db.from("politicians").upsert({
                id: polId,
                name: t.Representative,
                party: (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$quiver$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseParty"])(t.Party),
                state: t.State,
                chamber: t.House
            }, {
                onConflict: "id"
            });
            // Parse amount range
            const { min, max, mid } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$quiver$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseRange"])(t.Range);
            const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$quiver$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradeId"])(t);
            // Upsert trade (skip if already exists with prices)
            const { data: existing } = await db.from("trades").select("id, price_fetched").eq("id", id).single();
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
                    price_fetched: false
                });
            }
        }
        log.push(`Upserted ${politicianMap.size} politicians`);
        // ── Step 3: Fetch prices for trades whose exit date has passed ─────────
        const today = new Date();
        const todayStr = today.toISOString().slice(0, 10);
        const { data: unpriced } = await db.from("trades").select("*").eq("price_fetched", false).limit(50); // batch limit to stay within Polygon's rate limit
        log.push(`Found ${unpriced?.length ?? 0} trades needing prices`);
        let pricedCount = 0;
        for (const trade of unpriced ?? []){
            // Calculate the target exit date
            const tradeDate = new Date(trade.trade_date);
            const exitDate = new Date(tradeDate);
            exitDate.setUTCDate(exitDate.getUTCDate() + HOLD_DAYS);
            const exitDateStr = exitDate.toISOString().slice(0, 10);
            // Don't price until exit date has passed
            if (exitDateStr > todayStr) continue;
            // Fetch buy + exit price
            const [buyPrice, exitPrice] = await Promise.all([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$polygon$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getClosingPrice"])(trade.ticker, trade.trade_date),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$polygon$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getClosingPrice"])(trade.ticker, exitDateStr)
            ]);
            if (buyPrice === null || exitPrice === null) {
                console.warn(`Could not get prices for ${trade.ticker} (${trade.id})`);
                continue;
            }
            const { pnl, pnlPct } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$polygon$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calcPnl"])(trade.trade_type, buyPrice, exitPrice, trade.amount_mid);
            await db.from("trades").update({
                buy_price: buyPrice,
                exit_price: exitPrice,
                exit_date: exitDateStr,
                pnl,
                pnl_pct: pnlPct,
                price_fetched: true
            }).eq("id", trade.id);
            pricedCount++;
            // Small delay to respect Polygon's 5 req/min free limit
            await sleep(300);
        }
        log.push(`Priced ${pricedCount} trades`);
        // ── Step 4: Monthly rollup (runs if we crossed a month boundary) ───────
        const currentMonth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$simulation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["monthKey"])(today);
        const prevMonthKey = prevMonth(currentMonth);
        // Check if we already have results for last month
        const { data: existingMonthly } = await db.from("monthly_results").select("id").eq("month", prevMonthKey).limit(1);
        if (!existingMonthly || existingMonthly.length === 0) {
            log.push(`Running monthly rollup for ${prevMonthKey}...`);
            await runMonthlyRollup(db, prevMonthKey, log);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true,
            log
        });
    } catch (err) {
        console.error("Sync error:", err);
        return __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: false,
            error: err.message,
            log
        }, {
            status: 500
        });
    }
}
async function runMonthlyRollup(db, month, log) {
    // Get all trades that exited during this month
    const { data: monthTrades } = await db.from("trades").select("*").gte("exit_date", `${month}-01`).lt("exit_date", `${month}-31`).eq("price_fetched", true);
    if (!monthTrades || monthTrades.length === 0) {
        log.push(`No completed trades for ${month}`);
        return;
    }
    // Aggregate P&L per politician
    const pnlByPol = new Map();
    for (const t of monthTrades){
        const existing = pnlByPol.get(t.politician_id) ?? {
            name: t.politician_name,
            pnl: 0,
            count: 0
        };
        existing.pnl += t.pnl ?? 0;
        existing.count += 1;
        pnlByPol.set(t.politician_id, existing);
    }
    // Get current pool value
    const { data: lastPool } = await db.from("pool_history").select("pool_value").order("month", {
        ascending: false
    }).limit(1).single();
    const currentPool = lastPool?.pool_value ?? STARTING_POOL;
    // Build results array for ranking
    const results = Array.from(pnlByPol.entries()).map(([id, v])=>({
            politicianId: id,
            politicianName: v.name,
            monthPnl: v.pnl,
            tradePnls: []
        }));
    const ranked = (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$simulation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["rankAndWeight"])(results, currentPool);
    // Compute scaled P&L for pool update (normalize to pool size)
    const scaledTrades = monthTrades.map((t)=>({
            politicianId: t.politician_id,
            pnlPct: t.pnl_pct ?? 0,
            weight: 1 / (pnlByPol.get(t.politician_id)?.count ?? 1)
        }));
    const newPool = (0, __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$simulation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updatePool"])(currentPool, ranked, scaledTrades);
    const delta = newPool - currentPool;
    // Write monthly results
    for (const r of ranked){
        await db.from("monthly_results").upsert({
            month,
            politician_id: r.politicianId,
            politician_name: r.politicianName,
            total_pnl: r.monthPnl,
            trade_count: pnlByPol.get(r.politicianId)?.count ?? 0,
            rank: r.rank,
            weight: r.weight,
            allocation: r.allocation
        }, {
            onConflict: "month,politician_id"
        });
    }
    // Write pool history
    await db.from("pool_history").upsert({
        month,
        pool_value: newPool,
        delta
    }, {
        onConflict: "month"
    });
    log.push(`Month ${month}: ${ranked.length} politicians ranked. Pool: $${currentPool.toFixed(2)} → $${newPool.toFixed(2)} (${delta >= 0 ? "+" : ""}${delta.toFixed(2)})`);
}
function prevMonth(month) {
    const [y, m] = month.split("-").map(Number);
    const d = new Date(y, m - 2, 1);
    return d.toISOString().slice(0, 7);
}
function sleep(ms) {
    return new Promise((r)=>setTimeout(r, ms));
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__11c51k.._.js.map