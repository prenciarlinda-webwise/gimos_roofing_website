import Link from 'next/link'

/** Fallback for hosts that don't apply the 301s in nginx.conf: sends visitors on immediately. */
export default function RedirectNotice({ to, label }: { to: string; label: string }) {
  return (
    <section className="py-24 text-center px-4">
      <meta httpEquiv="refresh" content={`0;url=https://www.gimosroofing.com${to}`} />
      <h1 className="text-2xl font-bold text-secondary mb-4">This page has moved</h1>
      <Link href={to} className="text-secondary font-semibold underline">{label}</Link>
    </section>
  )
}
