CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  name TEXT,
  phone TEXT NOT NULL,
  locality TEXT NOT NULL,
  message TEXT,
  landing_page TEXT,
  referrer TEXT,
  source TEXT,
  medium TEXT,
  campaign TEXT,
  status TEXT NOT NULL DEFAULT 'NEW'
);
