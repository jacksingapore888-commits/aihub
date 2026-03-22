import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Database path - works in both dev and prod
const dbDir = path.join(process.cwd(), 'data');
const dbPath = path.join(dbDir, 'aihub.db');

// Ensure data directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Create singleton database instance
let db: Database.Database | null = null;

export function getDb() {
  if (!db) {
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    initDb();
  }
  return db;
}

// Initialize database schema
function initDb() {
  if (!db) return;

  db.exec(`
    CREATE TABLE IF NOT EXISTS tools (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      url TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      pricing_model TEXT NOT NULL,
      tags TEXT NOT NULL, -- JSON string array
      icon_url TEXT,
      screenshot_url TEXT,
      upvotes INTEGER DEFAULT 0,
      is_featured INTEGER DEFAULT 0, -- SQLite uses 0/1 for boolean
      is_approved INTEGER DEFAULT 1,
      launched_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_tools_category ON tools(category);
    CREATE INDEX IF NOT EXISTS idx_tools_slug ON tools(slug);
    CREATE INDEX IF NOT EXISTS idx_tools_featured ON tools(is_featured);
    CREATE INDEX IF NOT EXISTS idx_tools_created_at ON tools(created_at DESC);
  `);
}

// Tool type matching supabase.ts
export type Tool = {
  id: string;
  name: string;
  slug: string;
  url: string;
  description: string;
  category: string;
  pricing_model: string;
  tags: string[];
  icon_url: string | null;
  screenshot_url: string | null;
  upvotes: number;
  is_featured: boolean;
  is_approved: boolean;
  launched_at: string;
  created_at: string;
};

// Helper to convert DB row to Tool type
export function rowToTool(row: any): Tool {
  return {
    ...row,
    tags: JSON.parse(row.tags),
    is_featured: Boolean(row.is_featured),
    is_approved: Boolean(row.is_approved),
  };
}

// Helper to convert Tool to DB row
export function toolToRow(tool: Partial<Tool>): any {
  return {
    ...tool,
    tags: JSON.stringify(tool.tags || []),
    is_featured: tool.is_featured ? 1 : 0,
    is_approved: tool.is_approved ? 1 : 0,
  };
}

// Query helpers
export function getAllTools(): Tool[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM tools WHERE is_approved = 1 ORDER BY created_at DESC').all();
  return rows.map(rowToTool);
}

export function getFeaturedTools(): Tool[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM tools WHERE is_featured = 1 AND is_approved = 1 ORDER BY created_at DESC').all();
  return rows.map(rowToTool);
}

export function getToolBySlug(slug: string): Tool | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM tools WHERE slug = ? AND is_approved = 1').get(slug);
  return row ? rowToTool(row) : null;
}

export function getToolsByCategory(category: string): Tool[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM tools WHERE category = ? AND is_approved = 1 ORDER BY created_at DESC').all(category);
  return rows.map(rowToTool);
}

export function insertTool(tool: Tool): void {
  const db = getDb();
  const row = toolToRow(tool);
  const stmt = db.prepare(`
    INSERT INTO tools (
      id, name, slug, url, description, category, pricing_model,
      tags, icon_url, screenshot_url, upvotes, is_featured,
      is_approved, launched_at, created_at
    ) VALUES (
      @id, @name, @slug, @url, @description, @category, @pricing_model,
      @tags, @icon_url, @screenshot_url, @upvotes, @is_featured,
      @is_approved, @launched_at, @created_at
    )
  `);
  stmt.run(row);
}

export function deleteAllTools(): void {
  const db = getDb();
  db.prepare('DELETE FROM tools').run();
}
