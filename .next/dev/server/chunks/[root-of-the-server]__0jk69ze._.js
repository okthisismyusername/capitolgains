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
"[project]/capitol-gains/src/app/api/leaderboard/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
/**
 * /api/leaderboard — Returns current rankings, pool value, and trade history
 * Called by the frontend on page load and polled every 60s
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/capitol-gains/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/capitol-gains/src/lib/supabase.ts [app-route] (ecmascript)");
;
;
async function GET() {
    const [rankingsRes, poolRes, recentTradesRes] = await Promise.all([
        // Latest monthly rankings
        __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from("monthly_results").select("*").order("month", {
            ascending: false
        }).order("rank", {
            ascending: true
        }).limit(100),
        // Pool history (all months)
        __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from("pool_history").select("*").order("month", {
            ascending: true
        }),
        // 20 most recent priced trades for the feed
        __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from("trades").select("politician_name, ticker, trade_type, trade_date, exit_date, pnl, pnl_pct, amount_mid").eq("price_fetched", true).order("exit_date", {
            ascending: false
        }).limit(20)
    ]);
    // Group monthly results by politician for cumulative stats
    const byPolitician = new Map();
    for (const row of rankingsRes.data ?? []){
        if (!byPolitician.has(row.politician_id)) {
            byPolitician.set(row.politician_id, {
                id: row.politician_id,
                name: row.politician_name,
                latestRank: row.rank,
                latestWeight: row.weight,
                latestAllocation: row.allocation,
                cumulativePnl: 0,
                months: []
            });
        }
        const pol = byPolitician.get(row.politician_id);
        pol.cumulativePnl += row.total_pnl;
        pol.months.push({
            month: row.month,
            pnl: row.total_pnl,
            rank: row.rank
        });
    }
    const politicians = Array.from(byPolitician.values()).sort((a, b)=>a.latestRank - b.latestRank);
    // Current pool value
    const poolHistory = poolRes.data ?? [];
    const currentPool = poolHistory.length > 0 ? poolHistory[poolHistory.length - 1].pool_value : parseFloat(process.env.STARTING_POOL ?? "50");
    return __TURBOPACK__imported__module__$5b$project$5d2f$capitol$2d$gains$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        politicians,
        poolHistory: poolHistory.map((p)=>({
                month: p.month,
                value: p.pool_value,
                delta: p.delta
            })),
        currentPool,
        recentTrades: recentTradesRes.data ?? []
    }, {
        headers: {
            "Cache-Control": "s-maxage=60, stale-while-revalidate=300"
        }
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0jk69ze._.js.map