"use client"

import { useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowUpRight, Check, Copy, FlaskConical, Link2, MousePointer2,
  Percent, Plus, RefreshCw, Search, Target, X,
} from "lucide-react"
import { createLink } from "./actions"
import type { LinkRow } from "./store"

export default function Dashboard({ links }: { links: LinkRow[] }): React.JSX.Element {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState("")
  const [copied, setCopied] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const clicks = links.reduce((sum, link) => sum + link.clicks, 0)
  const conversions = links.reduce((sum, link) => sum + link.conversions, 0)
  const rate = clicks ? (100 * conversions / clicks).toFixed(1) + "%" : "0%"
  const metrics = [
    { label: "Total clicks", value: clicks, Icon: MousePointer2, color: "mint" },
    { label: "Conversions", value: conversions, Icon: Target, color: "lavender" },
    { label: "Conversion rate", value: rate, Icon: Percent, color: "amber" },
  ]
  const term = query.toLowerCase()
  const visible = links.filter(({ slug, destination }) =>
    slug.toLowerCase().includes(term) || destination.toLowerCase().includes(term)
  )

  async function copy(slug: string) {
    const url = location.origin + "/r/" + slug
    try {
      await navigator.clipboard.writeText(url)
      setCopied(slug)
    } catch {
      window.prompt("Copy your short link", url)
    }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    startTransition(async () => {
      const message = await createLink(data)
      setError(message)
      if (message === null) {
        form.reset()
        setQuery("")
        dialog.current?.close()
      }
    })
  }

  return (
    <>
      <header>
        <div className="wrap bar">
          <div className="brand"><span><Link2 size={24} /></span>Link Attributer</div>
          <span className="badge">Local workspace</span>
        </div>
      </header>
      <main className="wrap">
        <div className="bar overview">
          <h1>Overview</h1>
          <button className="icon refresh" aria-label="Refresh metrics" title="Refresh metrics" onClick={() => router.refresh()}>
            <RefreshCw size={17} />
          </button>
          <button onClick={() => {
            setError(null)
            dialog.current?.showModal()
          }}><Plus size={18} />New link</button>
        </div>

        <section className="metrics" aria-label="All-time metrics">
          {metrics.map(({ label, value, Icon, color }) => (
            <div className="panel metric" key={label}>
              <span className={"tile " + color}><Icon size={21} /></span>
              <div>{label}<output aria-label={label}>{value}</output></div>
            </div>
          ))}
        </section>

        <section className="banner">
          <span className="tile"><FlaskConical size={23} /></span>
          <div>
            <h2>Try the attribution flow</h2>
            <p>Open the welcome link and simulate a newsletter signup to see a conversion.</p>
          </div>
          <a href="/r/welcome">Try demo<ArrowUpRight size={17} /></a>
        </section>

        <section className="panel list">
          <div className="bar">
            <h2>Links <span>{links.length}</span></h2>
            <label className="search">
              <Search size={16} />
              <input type="search" aria-label="Search links" placeholder="Search links" value={query}
                onChange={event => setQuery(event.target.value)} />
            </label>
          </div>
          <table aria-label="Links">
            <thead><tr>
              <th>Short link &amp; destination</th><th>Clicks</th><th>Conversions</th><th aria-label="Copy" /><th>Campaing</th>
            </tr></thead>
            <tbody>
              {visible.map(({ slug, destination, clicks, conversions, campaing }) => (
                <tr key={slug}>
                  <td className="link">
                    <span className="tile"><Link2 size={18} /></span>
                    <div>
                      <a href={"/r/" + slug}>/r/{slug}</a>
                      <span title={destination}>{destination}</span>
                    </div>
                  </td>
                  <td>{clicks}</td>
                  <td>{conversions}</td>
                  <td>
                    <button className="icon" aria-label={"Copy " + slug} onClick={() => copy(slug)}>
                      {copied === slug ? <Check size={17} color="#088662" /> : <Copy size={16} />}
                    </button>
                  </td>
                  <td>{campaing}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!visible.length && <p className="empty">No matching links. Try another alias or destination.</p>}
        </section>
        <footer>All time. Each redirect counts as a click. Only the demo records conversions.</footer>
      </main>

      <dialog ref={dialog} className="panel" aria-labelledby="new-title">
        <div className="bar">
          <h2 id="new-title">New link</h2>
          <button className="icon" aria-label="Close" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
        <form onSubmit={submit}>
          <label>Destination URL<input required type="url" name="url" placeholder="https://example.com" /></label>
          <label>Custom alias (optional)<input name="slug" maxLength={48} placeholder="my-link" /></label>
          <label>Campaing (optional)<input name="campaing" maxLength={48} placeholder="Campaing" /></label>
          {error && <p role="alert">{error}</p>}
          <button disabled={pending}>{pending ? "Creating…" : "Create link"}</button>
        </form>
      </dialog>
    </>
  )
}
