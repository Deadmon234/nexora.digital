import { mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import Database from "better-sqlite3";

const dataDir = join(process.cwd(), "data");
const dbPath = join(dataDir, "nexora.db");

if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS quotes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    service TEXT NOT NULL,
    budget TEXT,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'nouveau',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL
  );
`);

const existingUsers = db.prepare("SELECT COUNT(*) as count FROM users").get() as { count: number };
if (existingUsers.count === 0) {
  db.prepare(
    "INSERT INTO users (username, password, role) VALUES (?, ?, ?), (?, ?, ?)",
  ).run("admin", "admin123", "admin", "client", "client123", "client");
}

export type QuoteRecord = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
  status: string;
  created_at: string;
};

export function saveQuote(input: {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}) {
  const statement = db.prepare(`
    INSERT INTO quotes (name, email, company, service, budget, message)
    VALUES (@name, @email, @company, @service, @budget, @message)
  `);

  const result = statement.run(input);
  return db
    .prepare("SELECT * FROM quotes WHERE id = ?")
    .get(result.lastInsertRowid) as QuoteRecord;
}

export function getAllQuotes() {
  return db.prepare("SELECT * FROM quotes ORDER BY id DESC").all() as QuoteRecord[];
}

export function getQuoteById(id: number) {
  return db.prepare("SELECT * FROM quotes WHERE id = ?").get(id) as QuoteRecord | undefined;
}

export function verifyCredentials(username: string, password: string) {
  return db
    .prepare("SELECT username, role FROM users WHERE username = ? AND password = ?")
    .get(username, password) as { username: string; role: string } | undefined;
}
