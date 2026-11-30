-- Viztech Studios — client portal API schema (Cloudflare D1 / SQLite)

CREATE TABLE IF NOT EXISTS clients (
  id                TEXT PRIMARY KEY,          -- VZ-XXXXXX
  email             TEXT NOT NULL UNIQUE,
  name              TEXT NOT NULL,
  pass_salt         TEXT NOT NULL,             -- hex, 16 bytes
  pass_hash         TEXT NOT NULL,             -- PBKDF2-SHA256 hex
  pass_iterations   INTEGER NOT NULL DEFAULT 310000,
  data              TEXT NOT NULL DEFAULT '{}', -- PortalData JSON (same shape as static mode)
  created_at        TEXT NOT NULL,
  updated_at        TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash  TEXT PRIMARY KEY,                -- SHA-256 hex of the bearer token
  client_id   TEXT NOT NULL,                   -- client id, or 'admin'
  role        TEXT NOT NULL,                   -- 'client' | 'admin'
  expires_at  INTEGER NOT NULL,                -- epoch ms
  created_at  TEXT NOT NULL
);

-- Project inquiries submitted by the public site wizard (V4.0).
CREATE TABLE IF NOT EXISTS inquiries (
  id           TEXT PRIMARY KEY,               -- VZ-INQ-XXXXXX
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  company      TEXT,
  service      TEXT,
  description  TEXT NOT NULL,
  features     TEXT,
  budget       TEXT,
  timeline     TEXT,
  ref_links    TEXT,
  status       TEXT NOT NULL DEFAULT 'new',    -- new | read | quoted | approved | archived
  notes        TEXT,
  payload      TEXT NOT NULL DEFAULT '{}',     -- the full structured brief (JSON)
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_sessions_client ON sessions(client_id);
