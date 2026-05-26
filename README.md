# Capitol Gains — Congressional Stock Tracker

Real-time simulation of the $50 performance-weighted pool, powered by actual
STOCK Act trade disclosures and historical stock price data.

---

## Setup (15 minutes)

### 1. Clone & install

```bash
git clone <your-repo>
cd capitol-gains
npm install
```

### 2. Get your API keys

| Service | URL | Free tier |
|---------|-----|-----------|
| Quiver Quant | https://www.quiverquant.com/ | 100 calls/day |
| Polygon.io | https://polygon.io/ | Unlimited historical, 5 req/min |
| Supabase | https://supabase.com/ | 500MB DB, free forever |

### 3. Set up Supabase

1. Create a new Supabase project
2. Go to **SQL Editor** and paste the contents of `supabase_schema.sql`
3. Click **Run** — this creates all 4 tables

### 4. Configure environment variables

```bash
cp .env.local.example .env.local
```

Then fill in your keys in `.env.local`.

### 5. Run locally

```bash
npm run dev
```

Open http://localhost:3000 — you'll see the empty state screen.

### 6. Trigger the first sync

```bash
curl -H "Authorization: Bearer YOUR_CRON_SECRET" http://localhost:3000/api/sync
```

This will:
- Fetch ~1,000 recent congressional trade disclosures from Quiver
- For any trades older than 30 days, fetch buy + exit prices from Polygon
- Calculate P&L and write everything to Supabase
- Run the monthly ranking + pool update

The first sync takes ~5 minutes due to Polygon's rate limit.
Subsequent syncs only process new trades (upsert, not re-fetch).

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add all `.env.local` variables in the Vercel dashboard under
**Settings → Environment Variables**.

The `vercel.json` file configures a daily cron at 6am UTC automatically.
Vercel sends the `CRON_SECRET` as the Authorization header.

---

## How the simulation works

### Data flow

```
Quiver Quant API          Polygon.io API
(trade disclosures)  →    (closing prices)
        ↓                       ↓
   Supabase DB  ←←  /api/sync (daily cron)
        ↓
   /api/leaderboard
        ↓
   Frontend (polls every 60s)
```

### Pool mechanics

1. **Starting pool**: $50 split equally among all tracked politicians
2. **Trade allocation**: Each politician's slice of the pool is invested
   proportionally across their disclosed trades
3. **P&L calculation**: `(exit_price / buy_price - 1) × allocation`
   — uses the midpoint of the STOCK Act dollar range
4. **Monthly ranking**: Politicians ranked by total P&L for the month
5. **Weighted re-allocation**: Rank 1 gets the largest slice next month,
   rank N gets the smallest (linear decay, everyone stays in)

### STOCK Act quirks

- Disclosures can be filed **up to 45 days late** — we use the *trade date*
  (not the filing date) as the buy price anchor
- Dollar amounts are ranges (e.g. `$15,001 - $50,000`) — we use the midpoint
- "Sale" disclosures are treated as short positions in the simulation

---

## File structure

```
src/
  app/
    page.tsx              # Frontend — leaderboard UI
    layout.tsx            # HTML shell + fonts
    api/
      sync/route.ts       # Daily cron — fetches trades + prices
      leaderboard/route.ts# Data API for the frontend
  lib/
    quiver.ts             # Quiver Quant API client
    polygon.ts            # Polygon.io API client
    simulation.ts         # Ranking + weighting engine
    supabase.ts           # DB client
supabase_schema.sql       # Run once in Supabase SQL editor
vercel.json               # Cron schedule (6am UTC daily)
.env.local.example        # Copy to .env.local and fill in keys
```

---

## Extending the simulation

**Add more politicians**: They'll be auto-created from Quiver data on first sync.

**Change hold period**: Set `HOLD_DAYS=60` in `.env.local` (default is 30).

**Change weighting formula**: Edit `rankAndWeight()` in `src/lib/simulation.ts`.
Current formula: linear decay. Try exponential decay for more aggressive weighting.

**Add party breakdown**: Query `monthly_results` joined with `politicians` filtered by `party`.
