import { connection } from "next/server"
import Dashboard from "./dashboard"
import { store } from "./store"

export default async function Home(): Promise<React.JSX.Element> {
  await connection()
  return <Dashboard links={store().links()} />
}
