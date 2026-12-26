import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { once } from "node:events"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { chromium } from "playwright"

const baseURL = "http://127.0.0.1:3417"
const destination = "https://example.org/launch?from=test#details"

test("local attribution journey", async t => {
  const directory = await mkdtemp(join(tmpdir(), "link-attributer-"))
  const server = spawn(process.execPath, [
    "node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", "3417"
  ], { env: { ...process.env, LINK_ATTRIBUTER_DB: join(directory, "links.sqlite") } })
  const exited = once(server, "exit")
  const errors = []
  let browser
  t.after(async () => {
    try {
      await browser?.close()
    } finally {
      const running = server.kill()
      await exited
      await rm(directory, { recursive: true, force: true })
      assert.ok(running, "Next exited unexpectedly")
    }
    assert.deepEqual(errors, [])
  })

  server.stderr.pipe(process.stderr)
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Next startup timed out")), 30000)
    let output = ""
    server.stdout.on("data", chunk => {
      output += chunk
      if (/ready/i.test(output)) {
        clearTimeout(timeout)
        resolve()
      }
    })
    exited.then(([code]) => {
      clearTimeout(timeout)
      reject(new Error("Next exited before ready with code " + code))
    }, reject)
  })

  browser = await chromium.launch()
  const page = await browser.newPage({ baseURL })
  page.on("pageerror", error => errors.push(error))
  page.setDefaultTimeout(8000)
  const button = name => page.getByRole("button", { name, exact: true })
  const dialog = page.getByRole("dialog")
  const url = page.getByLabel("Destination URL")
  const slug = page.getByLabel("Custom alias")
  const links = page.locator('tbody a')
  const totals = page.locator("output")
  const step = async (name, run) => {
    let completed = false
    await t.test(name, async () => {
      await run()
      completed = true
    })
    assert.ok(completed, name)
  }

  await step("fresh workspace opens creation dialog", async () => {
    await page.goto("/")
    await button("New link").click()
    await dialog.waitFor()
    assert.deepEqual(await totals.allTextContents(), ["0", "0", "0%"])
  })

  await step("rejects credentials and collisions without losing fields", async () => {
    await slug.fill("welcome")
    for (const [value, message] of [["https://user@example.org", /login details/i], [destination, /taken/i]]) {
      await url.fill(value)
      await button("Create link").click()
      await page.getByRole("alert").filter({ hasText: message }).waitFor()
      assert.equal(await url.inputValue(), value)
      assert.equal(await slug.inputValue(), "welcome")
    }
  })

  await step("corrected alias appears first", async () => {
    await slug.fill("launch")
    await button("Create link").click()
    await dialog.waitFor({ state: "hidden" })
    await button("Copy launch").waitFor()
    assert.deepEqual(await links.allTextContents(), ["/r/launch", "/r/welcome"])
  })

  await step("copy produces an absolute URL without visiting it", async () => {
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"])
    await button("Copy launch").click()
    await page.waitForFunction(async () => Boolean(await navigator.clipboard.readText()))
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), baseURL + "/r/launch")
    assert.equal(await totals.first().textContent(), "0")
  })

  await step("search matches either field and clears", async () => {
    const search = page.getByLabel("Search links")
    for (const term of ["LAUNCH", "EXAMPLE.ORG"]) {
      await search.fill(term)
      await button("Copy welcome").waitFor({ state: "hidden" })
      assert.deepEqual(await links.allTextContents(), ["/r/launch"])
    }
    await search.fill("absent")
    await page.getByText("No matching links. Try another alias or destination.").waitFor()
    assert.equal(await links.count(), 0)
    await search.clear()
    await button("Copy welcome").waitFor()
    assert.equal(await links.count(), 2)
  })

  await step("only a valid GET redirects", async () => {
    const head = await page.request.head("/r/launch")
    const missing = await page.request.get("/r/missing")
    const response = await page.request.get("/r/launch", { maxRedirects: 0 })

    assert.equal(head.status(), 405)
    assert.equal(head.headers().allow, "GET")
    assert.equal(missing.status(), 404)
    assert.equal(await missing.text(), "Link not found")
    assert.equal(response.status(), 302)
    assert.equal(response.headers().location, destination)
    assert.equal(response.headers()["cache-control"], "no-store")
    assert.equal(response.headers()["referrer-policy"], "no-referrer")
  })

  await step("refresh includes the external click", async () => {
    await button("Refresh metrics").click()
    await totals.filter({ hasText: "0.0%" }).waitFor()
    assert.deepEqual(await totals.allTextContents(), ["1", "0", "0.0%"])
  })

  let visit
  await step("demo signup records a conversion", async () => {
    await page.getByRole("link", { name: "Try demo" }).click()
    await button("Simulate signup").waitFor()
    visit = page.url()
    await button("Simulate signup").click()
    await page.getByRole("heading", { name: "Conversion recorded" }).waitFor()
  })

  await step("replaying a visit cannot convert twice", async () => {
    await page.goto(visit)
    await button("Simulate signup").click()
    await page.getByText("Open the welcome link to start a new visit.").waitFor()
  })

  await step("desktop and mobile show all-time and individual metrics", async () => {
    await page.getByText("Return to dashboard").click()
    await button("Copy welcome").waitFor()
    for (const width of [1280, 375]) {
      await page.setViewportSize({ width, height: 800 })
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      assert.deepEqual(await totals.allTextContents(), ["2", "1", "50.0%"])
      for (const [alias, conversions] of [["launch", "0"], ["welcome", "1"]]) {
        const row = page.getByRole("row").filter({ has: button("Copy " + alias) })
        assert.deepEqual((await row.locator("td").allTextContents()).slice(1, 3), ["1", conversions])
      }
    }
  })
})
