import { randomUUID } from "node:crypto"
import { mkdirSync } from "node:fs"
import { dirname } from "node:path"
import { DatabaseSync } from "node:sqlite"

export type LinkRow = {
  slug: string
  destination: string
  clicks: number
  conversions: number
  campaing: string
}

export type Store = {
  create(alias: string, value: string, campaing: string): string | null
  visit(slug: string): { destination: string, token: string | null } | null
  convert(token: string): boolean
  links(): LinkRow[]
  close(): void
}

export function openStore(path: string): Store {
  const db = new DatabaseSync(path)
  try {
    db.exec(`
      PRAGMA busy_timeout = 3000;
      PRAGMA foreign_keys = ON;
      CREATE TABLE IF NOT EXISTS links (
        slug TEXT PRIMARY KEY NOT NULL,
        destination TEXT NOT NULL,
        campaing TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS visits (
        id TEXT PRIMARY KEY NOT NULL,
        slug TEXT NOT NULL REFERENCES links(slug),
        created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        converted INTEGER NOT NULL DEFAULT 0 CHECK(converted IN (0,1))
      );
      CREATE INDEX IF NOT EXISTS by_slug ON visits(slug);
    `)
    const insert = db.prepare("INSERT INTO links(slug, destination, campaing) VALUES (?, ?, ?) ON CONFLICT(slug) DO NOTHING")
    insert.run("welcome", "/demo", "")
    const find = db.prepare("SELECT destination FROM links WHERE slug = ?")
    const record = db.prepare("INSERT INTO visits(id, slug) VALUES (?, ?)")
    const convert = db.prepare(`
      UPDATE visits SET converted = 1
      WHERE id = ? AND slug = 'welcome' AND converted = 0
    `)
    const totals = db.prepare(`
      SELECT links.slug, links.destination, COUNT(visits.id) AS clicks,
             COALESCE(SUM(visits.converted), 0) AS conversions, links.campaing AS campaing
      FROM links LEFT JOIN visits ON links.slug = visits.slug
      GROUP BY links.slug ORDER BY links.rowid DESC
    `)

    return {
      create(alias, value, campaing) {
        const slug = alias.trim().toLowerCase() || randomUUID().slice(0, 8)
        if (!/^[a-z0-9_-]{1,48}$/.test(slug)) {
          return "Use up to 48 letters, digits, underscores or hyphens."
        }
        const url = URL.parse(value.trim())
        if (!url || !["http:", "https:"].includes(url.protocol) || url.username || url.password) {
          return "Enter an HTTP or HTTPS URL without login details."
        }
        return insert.run(slug, url.href, campaing).changes === 1 ? null : "That alias is taken. Choose another."
      },
      visit(slug) {
        const link = find.get(slug)
        if (!link) return null

        const id = randomUUID()
        record.run(id, slug)
        return { destination: link.destination as string, token: slug === "welcome" ? id : null }
      },
      convert(token) {
        return convert.run(token).changes === 1
      },
      links() {
        return totals.all().map(row => ({ ...row } as LinkRow))
      },
      close() {
        db.close()
        if (cached === this) cached = undefined
      },
    }
  } catch (error) {
    db.close()
    throw error
  }
}

let cached: Store | undefined

export function store(): Store {
  if (!cached) {
    const path = process.env.LINK_ATTRIBUTER_DB ?? ".data/links.sqlite"
    mkdirSync(dirname(path), { recursive: true })
    cached = openStore(path)
  }
  return cached
}
