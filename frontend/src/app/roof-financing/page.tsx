import { Metadata } from 'next'
import Link from 'next/link'

// nginx 301s /roof-financing to /roof-financing-florida. This page is only a fallback
// for hosts where that redirect isn't applied.
export const metadata: Metadata = {
  title: { absolute: "Roof Financing - Gimo's Roofing" },
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.gimosroofing.com/roof-financing-florida' },
}

export default function RoofFinancingRedirectPage() {
  return (
    <section className="py-24 text-center px-4">
      <meta httpEquiv="refresh" content="0;url=/roof-financing-florida" />
      <h1 className="text-2xl font-bold text-secondary mb-4">Roof Financing</h1>
      <Link href="/roof-financing-florida" className="text-secondary font-semibold underline">Go to our roof financing page</Link>
    </section>
  )
}
