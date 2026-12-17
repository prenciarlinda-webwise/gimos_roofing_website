import Link from 'next/link'
import AnswerTable from './AnswerTable'
import { cities } from '@/lib/cities'

const link = 'text-secondary underline decoration-primary decoration-2 underline-offset-2'

function serviceHref(name: string) {
  if (/tarping/i.test(name)) return '/services/emergency-roof-repair'
  if (/repair/i.test(name)) return '/services/roof-repair'
  if (/commercial/i.test(name)) return '/services/commercial-roofing'
  if (/low-slope/i.test(name)) return '/services/roof-waterproofing'
  if (/metal|aluminum/i.test(name)) return '/services/metal-roofing'
  if (/inspection/i.test(name)) return '/services/roof-inspection'
  return '/services/roof-replacement'
}

/** City price table plus local permit notes, shown directly below the hero. */
export default function CityAnswer({ slug }: { slug: string }) {
  const c = cities[slug]
  const table = c.table ?? {
    columns: ['Service', 'Typical price', 'What it covers'],
    rows: [
      ...(c.replacement ?? []),
      ['Roof repair', 'Starting at $500', 'Leaks, flashing, and damaged shingles'],
      ['Emergency tarping', '$300 to $800', '24/7 response for active leaks and storm openings'],
      ['Roof inspection', 'Free', 'Photos and a written estimate'],
    ],
  }
  return (
    <>
      <AnswerTable
        heading={`Roofing Costs in ${c.name}, FL`}
        columns={table.columns}
        rows={table.rows.map(([name, ...rest]) => [<Link key={name} href={serviceHref(name)} className={link}>{name}</Link>, ...rest])}
        note={<>Size, pitch, decking, and material change the final price. You get it in writing after a free inspection. See <Link href="/" className={link}>our Jacksonville roofing company</Link>, <Link href="/reviews" className={link}>customer reviews</Link>, and <Link href="/roof-financing-florida" className={link}>financing on approved credit</Link>.</>}
      />
      <section className="py-14 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-secondary mb-3">{c.permitHeading}</h2>
          <p className="text-gray-600">{c.permits}</p>
        </div>
      </section>
    </>
  )
}
