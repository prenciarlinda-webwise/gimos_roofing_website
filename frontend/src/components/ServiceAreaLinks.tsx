import Link from 'next/link'

interface ServiceAreaLinksProps {
  heading: string
  /** Sentence before the links */
  intro: string
  /** Three city pages most relevant to this service */
  cities: { href: string; label: string; text: string }[]
  /** Related services, for pages without a related services section */
  siblings?: { href: string; label: string }[]
}

const link = 'text-secondary font-semibold underline decoration-primary decoration-2 underline-offset-2'

export default function ServiceAreaLinks({ heading, intro, cities, siblings }: ServiceAreaLinksProps) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="section-title mb-3">{heading}</h2>
        <p className="text-gray-600 max-w-3xl mb-8">{intro} We cover Duval, St. Johns, Clay, and Nassau counties from our <Link href="/" className={link}>Jacksonville roofing office</Link>. See <Link href="/service-areas" className={link}>all service areas</Link>.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {cities.map((c) => (
            <Link key={c.href} href={c.href} className="group card p-6">
              <h3 className="font-bold text-secondary mb-2 group-hover:underline">{c.label}</h3>
              <p className="text-gray-600 text-sm">{c.text}</p>
            </Link>
          ))}
        </div>
        {siblings && (
          <p className="text-gray-600 mt-8">
            Related services{' '}
            {siblings.map((s, i) => <span key={s.href}>{i > 0 && (i === siblings.length - 1 ? ', and ' : ', ')}<Link href={s.href} className={link}>{s.label}</Link></span>)}.
          </p>
        )}
      </div>
    </section>
  )
}
