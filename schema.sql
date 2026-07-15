-- Sage schema for Neon (Postgres)
-- No RLS needed — all access goes through Vercel API routes with Clerk JWT auth

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL UNIQUE,
  name TEXT,
  goal TEXT DEFAULT 'maintain',
  cal INTEGER DEFAULT 2100,
  protein INTEGER DEFAULT 160,
  carbs INTEGER DEFAULT 200,
  fat INTEGER DEFAULT 65,
  water INTEGER DEFAULT 8,
  weight NUMERIC,
  is_premium BOOLEAN DEFAULT FALSE,
  weight_unit TEXT DEFAULT 'kg',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  date DATE NOT NULL,
  name TEXT NOT NULL,
  time TEXT,
  cal INTEGER DEFAULT 0,
  protein NUMERIC DEFAULT 0,
  carbs NUMERIC DEFAULT 0,
  fat NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS water_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  date DATE NOT NULL,
  glasses INTEGER DEFAULT 0,
  UNIQUE (user_id, date)
);

CREATE TABLE IF NOT EXISTS weight_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  date DATE NOT NULL,
  weight NUMERIC NOT NULL,
  UNIQUE (user_id, date)
);

CREATE INDEX IF NOT EXISTS meals_user_date ON meals (user_id, date);
CREATE INDEX IF NOT EXISTS weight_logs_user ON weight_logs (user_id, date);
