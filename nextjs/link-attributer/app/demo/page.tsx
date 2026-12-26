import { ArrowLeft, Mail, CircleCheck } from "lucide-react"
import { convert } from "../actions"

export default async function Demo({ searchParams }: {
  searchParams: Promise<{ visit?: string | string[], result?: string | string[] }>
}): Promise<React.JSX.Element> {
  const { visit, result } = await searchParams
  const token = typeof visit === "string" && visit
  const counted = !token && result === "counted"
  return (
    <main className="demo">
      <section className="panel">
        <span className="tile mint">{counted ? <CircleCheck /> : <Mail />}</span>
        <strong>DEMO DESTINATION</strong>
        <h1>{counted ? "Conversion recorded" : "Newsletter signup"}</h1>
        {token ? (
          <form action={convert}>
            <input type="hidden" name="visit" value={token} />
            <button>Simulate signup</button>
          </form>
        ) : (
          <p>{counted ? "Your welcome link earned one conversion." : "Open the welcome link to start a new visit."}</p>
        )}
        <a href="/"><ArrowLeft size={16} />Return to dashboard</a>
      </section>
    </main>
  )
}
