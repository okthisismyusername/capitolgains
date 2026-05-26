"use client";

import { useEffect, useState, useCallback } from "react";

interface Politician {
  id: string;
  name: string;
  latestRank: number;
  latestWeight: number;
  latestAllocation: number;
  cumulativePnl: number;
  months: Array<{ month: string; pnl: number; rank: number }>;
}

interface PoolPoint {
  month: string;
  value: number;
  delta: number | null;
}

interface Trade {
  politician_name: string;
  ticker: string;
  trade_type: string;
  trade_date: string;
  exit_date: string;
  pnl: number;
  pnl_pct: number;
  amount_mid: number;
}

interface LeaderboardData {
  politicians: Politician[];
  poolHistory: PoolPoint[];
  currentPool: number;
  recentTrades: Trade[];
}

function fmt(n: number): string {
  const sign = n >= 0 ? "+" : "-";
  return `${sign}$${Math.abs(n).toFixed(2)}`;
}
function fmtPct(n: number): string {
  return `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;
}

export default function Home() {
  const [data, setData] = useState<LeaderboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch("/api/leaderboard");
      if (res.ok) {
        setData(await res.json());
        setLastUpdated(new Date());
      }
    } catch (e) {
      console.error("Failed to fetch leaderboard:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60_000); // poll every 60s
    return () => clearInterval(interval);
  }, [fetchData]);

  const poolChange = data
    ? data.currentPool - (data.poolHistory[0]?.value ?? 50)
    : 0;

  return (
    <main style={{ background: "#0a0c0f", minHeight: "100vh", color: "#e8edf2", fontFamily: "'IBM Plex Sans', sans-serif", paddingBottom: 60 }}>

      {/* ── Header ── */}
      <header style={{ borderBottom: "1px solid #1e2530", padding: "20px 40px", display: "flex", alignItems: "baseline", gap: 20, position: "sticky", top: 0, background: "rgba(10,12,15,0.95)", backdropFilter: "blur(10px)", zIndex: 100 }}>
        <div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.4rem", letterSpacing: 4, color: "#c8f000", lineHeight: 1, margin: 0 }}>CAPITOL GAINS</h1>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.7rem", color: "#5a6475", letterSpacing: 2 }}>
            REAL CONGRESSIONAL STOCK TRADES — LIVE PERFORMANCE POOL
          </span>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", color: "#5a6475", letterSpacing: 2 }}>TOTAL POOL</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", color: "#c8f000", letterSpacing: 2 }}>
            {data ? `$${data.currentPool.toFixed(2)}` : "—"}
          </div>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", color: poolChange >= 0 ? "#00d97e" : "#ff3b3b" }}>
            {data ? `${fmt(poolChange)} from start` : ""}
          </div>
        </div>
      </header>

      {loading ? (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh", fontFamily: "'IBM Plex Mono', monospace", color: "#5a6475", letterSpacing: 2 }}>
          LOADING TRADE DATA...
        </div>
      ) : !data || data.politicians.length === 0 ? (
        <EmptyState />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px" }}>

          {/* ── Leaderboard ── */}
          <div style={{ padding: "30px 40px", borderRight: "1px solid #1e2530" }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", letterSpacing: 3, color: "#5a6475", marginBottom: 20 }}>
              POLITICIAN RANKINGS — REAL TRADES
            </div>
            {data.politicians.map((pol) => {
              const latestMonth = pol.months[0];
              const monthPnl = latestMonth?.pnl ?? 0;
              const rankNum = pol.latestRank;
              const rankColors: Record<number, string> = { 1: "#f5a623", 2: "#9ba3af", 3: "#8B6914" };
              const accentColor = rankColors[rankNum] ?? (monthPnl >= 0 ? "#00d97e" : "#ff3b3b");

              return (
                <div key={pol.id} style={{ background: "#111418", border: "1px solid #1e2530", marginBottom: 8, padding: "16px 20px", display: "grid", gridTemplateColumns: "36px 1fr auto auto", alignItems: "center", gap: 16, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: accentColor }} />
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", color: accentColor, textAlign: "center" }}>
                    {rankNum}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>{pol.name}</div>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", color: "#5a6475", marginTop: 2 }}>
                      {latestMonth?.month ?? "—"} · {pol.months.length} months tracked
                    </div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.6rem", color: "#5a6475" }}>WEIGHT</div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.1rem" }}>
                      {(pol.latestWeight * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", color: "#5a6475" }}>
                      ALLOC: ${pol.latestAllocation.toFixed(2)}
                    </div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.3rem", color: monthPnl >= 0 ? "#00d97e" : "#ff3b3b" }}>
                      {fmt(monthPnl)}
                    </div>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.6rem", color: "#5a6475" }}>
                      ALL: {fmt(pol.cumulativePnl)}
                    </div>
                  </div>
                  <div style={{ position: "absolute", bottom: 0, left: 0, height: 2, background: "#c8f000", opacity: 0.3, width: `${Math.min(pol.latestWeight * 300, 100)}%`, transition: "width 0.5s" }} />
                </div>
              );
            })}
          </div>

          {/* ── Sidebar ── */}
          <div style={{ padding: "30px 24px" }}>
            {/* Pool chart */}
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", letterSpacing: 3, color: "#5a6475", marginBottom: 12 }}>POOL HISTORY</div>
            <div style={{ background: "#111418", border: "1px solid #1e2530", padding: 20, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", color: "#5a6475" }}>VALUE OVER TIME</span>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1rem", letterSpacing: 2, color: poolChange >= 0 ? "#00d97e" : "#ff3b3b" }}>
                  {fmt(poolChange)} ({fmtPct((poolChange / 50) * 100)})
                </span>
              </div>
              <PoolChart history={data.poolHistory} />
            </div>

            {/* Trade feed */}
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", letterSpacing: 3, color: "#5a6475", marginBottom: 12 }}>REAL TRADE FEED</div>
            <div style={{ background: "#111418", border: "1px solid #1e2530", maxHeight: 420, overflowY: "auto" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid #1e2530", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", color: "#5a6475", letterSpacing: 2, position: "sticky", top: 0, background: "#111418" }}>
                COMPLETED TRADES (REAL)
              </div>
              {data.recentTrades.length === 0 ? (
                <div style={{ padding: 20, fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.7rem", color: "#5a6475" }}>
                  No priced trades yet. Run /api/sync to fetch data.
                </div>
              ) : (
                data.recentTrades.map((t, i) => (
                  <div key={i} style={{ padding: "10px 16px", borderBottom: "1px solid rgba(30,37,48,0.5)", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.7rem", display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
                    <div>
                      <span style={{ color: "#e8edf2", fontWeight: 600 }}>{t.politician_name.split(" ").pop()}</span>
                      <span style={{ color: "#5a6475" }}> ${t.ticker}</span>
                      <div style={{ color: "#5a6475", fontSize: "0.6rem" }}>
                        {t.trade_type} · {t.trade_date} → {t.exit_date}
                      </div>
                    </div>
                    <div style={{ fontWeight: 600, color: t.pnl >= 0 ? "#00d97e" : "#ff3b3b" }}>
                      {fmtPct(t.pnl_pct)}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Last updated */}
            {lastUpdated && (
              <div style={{ marginTop: 12, fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.6rem", color: "#5a6475", textAlign: "right" }}>
                UPDATED {lastUpdated.toLocaleTimeString()} · AUTO-REFRESHES EVERY 60S
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

function PoolChart({ history }: { history: PoolPoint[] }) {
  if (history.length === 0) {
    return <div style={{ height: 80, display: "flex", alignItems: "center", justifyContent: "center", color: "#5a6475", fontSize: 12 }}>No data yet</div>;
  }
  const max = Math.max(...history.map((p) => p.value), 50) * 1.1;
  return (
    <div style={{ height: 80, display: "flex", alignItems: "flex-end", gap: 3, marginTop: 12 }}>
      {history.map((p, i) => {
        const pct = (p.value / max) * 100;
        const isCurrent = i === history.length - 1;
        return (
          <div key={p.month} title={`${p.month}: $${p.value.toFixed(2)}`} style={{ flex: 1, minWidth: 8, background: "#1e2530", position: "relative", height: "100%" }}>
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#c8f000", opacity: isCurrent ? 1 : 0.5, height: `${pct}%`, transition: "height 0.5s" }} />
          </div>
        );
      })}
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "60vh", gap: 16 }}>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", letterSpacing: 4, color: "#c8f000" }}>NO DATA YET</div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.8rem", color: "#5a6475", textAlign: "center", maxWidth: 400, lineHeight: 1.8 }}>
        The database is empty. Trigger the sync endpoint to pull live congressional trades:
      </div>
      <code style={{ background: "#111418", border: "1px solid #1e2530", padding: "10px 20px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.8rem", color: "#c8f000" }}>
        GET /api/sync
      </code>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", color: "#5a6475" }}>
        (Include Authorization: Bearer YOUR_CRON_SECRET header)
      </div>
    </div>
  );
}
