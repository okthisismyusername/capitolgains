-- ============================================================
-- Capitol Gains — Supabase schema
-- Run this in your Supabase SQL editor once to set up the DB
-- ============================================================

-- Politicians master list
create table if not exists politicians (
  id          text primary key,           -- e.g. "nancy-pelosi"
  name        text not null,
  party       text not null,              -- "D" | "R" | "I"
  state       text not null,
  chamber     text not null,              -- "House" | "Senate"
  created_at  timestamptz default now()
);

-- Raw trade disclosures from Quiver Quant
create table if not exists trades (
  id              text primary key,       -- quiver trade id or composite key
  politician_id   text references politicians(id),
  politician_name text not null,          -- raw name from API
  ticker          text not null,
  trade_type      text not null,          -- "Buy" | "Sell"
  trade_date      date not null,
  filed_date      date,
  amount_min      numeric,                -- lower bound of disclosed range ($)
  amount_max      numeric,                -- upper bound of disclosed range ($)
  amount_mid      numeric,                -- midpoint used for calculations
  buy_price       numeric,                -- closing price on trade_date (from Polygon)
  exit_price      numeric,                -- closing price on trade_date + HOLD_DAYS
  exit_date       date,
  pnl             numeric,                -- (exit_price/buy_price - 1) * amount_mid
  pnl_pct         numeric,                -- percentage return
  price_fetched   boolean default false,
  created_at      timestamptz default now()
);

-- Monthly aggregates per politician (computed by cron)
create table if not exists monthly_results (
  id              bigserial primary key,
  month           text not null,          -- "2024-01"
  politician_id   text references politicians(id),
  politician_name text not null,
  total_pnl       numeric default 0,
  trade_count     int default 0,
  rank            int,
  weight          numeric,                -- allocation weight for next month
  allocation      numeric,                -- dollar amount from pool
  created_at      timestamptz default now(),
  unique (month, politician_id)
);

-- Pool value over time
create table if not exists pool_history (
  id          bigserial primary key,
  month       text not null unique,       -- "2024-01"
  pool_value  numeric not null,
  delta       numeric,                    -- change from previous month
  created_at  timestamptz default now()
);

-- Indexes
create index if not exists trades_politician_id on trades(politician_id);
create index if not exists trades_trade_date on trades(trade_date);
create index if not exists trades_price_fetched on trades(price_fetched) where price_fetched = false;
create index if not exists monthly_results_month on monthly_results(month);
