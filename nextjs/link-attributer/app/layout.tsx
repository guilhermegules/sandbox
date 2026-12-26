import "@fontsource-variable/inter"
import "./styles.css"

export const metadata = { title: "Link Attributer" }

export default function Layout({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <html lang="en"><body>{children}</body></html>
}
