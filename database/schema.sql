-- Run in Supabase SQL editor

CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       TEXT UNIQUE NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE meals (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID REFERENCES users(id) ON DELETE CASCADE,
  name         TEXT NOT NULL,
  category     TEXT CHECK (category IN (
                 'healthy', 'fast_food', 'snack',
                 'beverage', 'homemade', 'other'
               )) DEFAULT 'other',
  calories     INT,
  logged_at    TIMESTAMPTZ DEFAULT NOW(),
  notes        TEXT
);

CREATE TABLE recommendations (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meal_id         UUID REFERENCES meals(id) ON DELETE CASCADE,
  suggestion      TEXT NOT NULL,
  reasoning       TEXT,
  healthier_swap  TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE health_scores (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  score      INT CHECK (score BETWEEN 0 AND 100),
  calculated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX ON meals(user_id, logged_at DESC);
CREATE INDEX ON health_scores(user_id, calculated_at DESC);

-- Row Level Security
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own meals" ON meals
  USING (auth.uid() = user_id);
