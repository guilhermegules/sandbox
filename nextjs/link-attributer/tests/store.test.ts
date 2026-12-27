import assert from "node:assert/strict"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { DatabaseSync } from "node:sqlite"
import { test, type TestContext } from "node:test"
import { openStore } from "../app/store.ts"

const welcome = { slug: "welcome", destination: "/demo", clicks: 0, conversions: 0, campaing: "" }
const destination = "https://example.org/shop?a=b#details"

function memory(t: TestContext) {
  const db = openStore(":memory:")
  t.after(() => db.close())
  return db
}

function fixture(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "link-attributer-"))
  t.after(() => rmSync(dir, { recursive: true }))
  return join(dir, "links.sqlite")
}

test("seeds a single plain welcome row", t => {
  const db = memory(t)

  const rows = db.links()

  assert.deepEqual(rows, [welcome])
  assert.equal(Object.getPrototypeOf(rows[0]), Object.prototype)
})

test("normalized conflicts preserve the existing destination", t => {
  const db = memory(t)

  const error = db.create(" Welcome ", destination, "")

  assert.equal(error, "That alias is taken. Choose another.")
  assert.deepEqual(db.links(), [welcome])
})

for (const alias of ["a/b", "a".repeat(49)]) {
  test(`rejects invalid alias ${alias}`, t => {
    const db = memory(t)

    const error = db.create(alias, destination, "")

    assert.equal(error, "Use up to 48 letters, digits, underscores or hyphens.")
    assert.deepEqual(db.links(), [welcome])
  })
}

for (const url of ["https://", "/relative", "javascript:void(0)", "https://user@example.org", "http://:pass@example.org"]) {
  test(`rejects invalid destination ${url}`, t => {
    const db = memory(t)

    const error = db.create("shop", url, "")

    assert.equal(error, "Enter an HTTP or HTTPS URL without login details.")
    assert.deepEqual(db.links(), [welcome])
  })
}

test("blank aliases generate eight hex digits and store canonical URLs", t => {
  const db = memory(t)

  const result = db.create("  ", " http://EXAMPLE.org ", "")

  assert.equal(result, null)
  assert.match(db.links()[0].slug, /^[a-f0-9]{8}$/)
  assert.equal(db.links()[0].destination, "http://example.org/")
})

test("normalized maximum length aliases and visits survive reopening", t => {
  const path = fixture(t)
  const slug = "shOp_-" + "a".repeat(42)
  const db = openStore(path)

  try {
    assert.equal(db.create(` ${slug} `, destination, "launch"), null)
    db.visit(slug.toLowerCase())
  } finally {
    db.close()
  }
  const reopened = openStore(path)
  try {
    assert.deepEqual(reopened.links(), [
      { slug: slug.toLowerCase(), destination, clicks: 1, conversions: 0, campaing: "launch" },
      welcome,
    ])
  } finally {
    reopened.close()
  }
})

test("external visits preserve the URL and withhold tokens", t => {
  const db = memory(t)
  db.create("shop", destination, "")

  const visits = [db.visit("shop"), db.visit("shop")]

  assert.deepEqual(visits, [{ destination, token: null }, { destination, token: null }])
  assert.equal(db.links()[0].clicks, 2)
})

test("visits require an exact slug match", t => {
  const db = memory(t)

  const result = db.visit("Welcome")

  assert.equal(result, null)
  assert.deepEqual(db.links(), [welcome])
})

test("each welcome visit converts independently once", t => {
  const db = memory(t)
  const first = db.visit("welcome")?.token
  const second = db.visit("welcome")?.token
  assert.ok(first && second)
  assert.notEqual(first, second)

  const results = [first, first, "unknown", second].map(token => db.convert(token))

  assert.deepEqual(results, [true, false, false, true])
  assert.deepEqual(db.links(), [{ ...welcome, clicks: 2, conversions: 2 }])
})

test("even a known external visit id cannot convert", t => {
  const path = fixture(t)
  const db = openStore(path)
  try {
    db.create("shop", destination, "")
    db.visit("shop")
    const reader = new DatabaseSync(path)
    try {
      const id = reader.prepare("SELECT id FROM visits WHERE slug = 'shop'").get()?.id
      assert.ok(typeof id === "string")

      const result = db.convert(id)

      assert.equal(result, false)
      assert.equal(db.links()[0].conversions, 0)
    } finally {
      reader.close()
    }
  } finally {
    db.close()
  }
})
