import { store } from "../../store"

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
): Promise<Response> {
  const { slug } = await context.params
  const visit = store().visit(slug)
  if (!visit) return new Response("Link not found", { status: 404 })
  return new Response(null, {
    status: 302,
    headers: {
      Location: visit.token === null ? visit.destination : "/demo?visit=" + visit.token,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  })
}

export function HEAD(): Response {
  return new Response(null, { status: 405, headers: { Allow: "GET" } })
}
