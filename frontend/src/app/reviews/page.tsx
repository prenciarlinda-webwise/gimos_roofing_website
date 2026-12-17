import { Metadata } from 'next'
import Link from 'next/link'
import TrustindexWidget from '@/components/TrustindexWidget'

const title = "Gimo's Roofing Reviews Jacksonville FL - 5-Star Roofer"
const description = "Read Gimo's Roofing reviews from Jacksonville FL homeowners. 5.0 stars across 121 Google reviews for roof replacement and repair. Call (904) 606-5313."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, url: 'https://www.gimosroofing.com/reviews' },
  alternates: { canonical: 'https://www.gimosroofing.com/reviews' },
}

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'
const googleUrl = 'https://maps.app.goo.gl/hC3XuE5pKA2ypPAQA'

// Word for word from Google reviews, checked December 17, 2026. Shortened reviews are marked as excerpts.
const reviews = [
  { name: 'Leslie Kruger', job: 'Roof replacement', text: 'I have a small house but they had my roof done in one day. They came back the next day and cleaned everything spotless. If I didn’t know they were there, I would have never known. Ivan came out gave me a very fair estimate and in a couple days when it stopped raining it was done .', excerpt: true },
  { name: 'Nathan Loper', job: 'Roof replacement', text: 'After getting ghosted by another company and getting a couple other quotes. We went with Gimo’s because they gave us the best deal on our roof replacement. Ivan answered all of our questions immediately and was always available to respond to our text’s.', excerpt: true },
  { name: 'Cynthia', job: 'Roof repair', text: 'I’ve had the opportunity to work with Gimo’s Roofing at multiple properties, and they have become my go-to for roof repairs. They’re professional, knowledgeable, and offer reasonable pricing. What I appreciate most is that they take the time to assess the problem, explain what actually needs to be done, and work with you to find a solution that stays within your budget.', excerpt: true },
  { name: 'Lauren Robinson', job: 'Flat roof in Arlington', text: "We had Gimo's Roofing re do the flat roof on our rental in Arlington and it held up great for 6 years. We noticed a few leaks during the heavy rain this year and they were out with in a couple days resealing and spots that looked sketchy and repaired the damage on the carport.", excerpt: true },
  { name: 'Jenn D', job: 'Roof installation', text: 'I had an excellent experience with my roof installation from start to finish. The entire team was courteous, professional, and a pleasure to work with. Their pricing was very competitive, and they completed the entire installation in just one day.', excerpt: true },
  { name: 'Stephen Matthews', job: 'Chimney flashing leak', text: "I recommend Gimo's Roofing. Fast response time, they kept in touch with text, phone calls and emails and are now my go-to for my roofing needs.", excerpt: true },
  { name: 'Jay Varney', job: 'Roofing', text: "Could not be happier with the whole experience with Gimo's Roofing. Communication was excellent, the crew was very nice and respectful, they did what they said, delivered a great product and even got it done quicker than expected. Would recommend to anyone.", excerpt: false },
]

const pageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.gimosroofing.com/reviews#webpage', url: 'https://www.gimosroofing.com/reviews', name: title, description, isPartOf: { '@id': 'https://www.gimosroofing.com/#website' }, about: { '@id': 'https://www.gimosroofing.com/#business' } },
    { '@type': 'BreadcrumbList', '@id': 'https://www.gimosroofing.com/reviews#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.gimosroofing.com/' },
      { '@type': 'ListItem', position: 2, name: 'Reviews', item: 'https://www.gimosroofing.com/reviews' },
    ] },
  ],
}

const link = 'text-secondary font-semibold underline decoration-primary decoration-2 underline-offset-2'

export default function ReviewsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <section className="bg-secondary text-white pt-16 md:pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="text-sm mb-6">
            <Link href="/" className="text-gray-300 hover:underline">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-primary">Reviews</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">Gimo&apos;s Roofing Reviews in Jacksonville FL</h1>
          <p className="text-lg text-gray-200 max-w-3xl mb-8">Gimo&apos;s Roofing has a 5.0-star rating across 121 Google reviews. Customers often mention fair prices, quick replies from Ivan, the owner, and how clean the yard is afterward. Below are their own words, plus our live review feed.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={estimateUrl} id="cta-reviews-estimate" target="_blank" rel="noopener" className="btn-notch bg-primary text-secondary hover:bg-primary-light">Get Free Estimate</a>
            <a href="tel:+19046065313" id="cta-reviews-call" className="btn-notch bg-white text-secondary hover:bg-gray-100">(904) 606-5313</a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title mb-3">What Jacksonville Homeowners Say</h2>
          <p className="text-gray-600 mb-10">All of these come from our <a href={googleUrl} target="_blank" rel="noopener" className={link}>Google profile</a>. Shortened reviews are marked.</p>
          <div className="md:columns-2 gap-8">
            {reviews.map((r) => (
              <figure key={r.name} className="break-inside-avoid mb-8 bg-gray-50 p-6 border-t-4 border-primary">
                <blockquote className="text-gray-700">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm text-gray-600"><span className="font-bold text-secondary">{r.name}</span>, {r.job}. Google review{r.excerpt ? ' (excerpt)' : ''}.</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title mb-8">Latest Google Reviews</h2>
          <TrustindexWidget src="https://cdn.trustindex.io/loader.js?bb29f2a7656c255c6a16cfadafe" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title mb-4">The Work Behind the Reviews</h2>
          <p className="text-gray-600 mb-4">Most reviews are about <Link href="/services/roof-replacement" className={link}>a full roof replacement</Link> or <Link href="/services/roof-repair" className={link}>a leak or shingle repair</Link>. Each job gets a free inspection, photos, and a written price first.</p>
          <p className="text-gray-600">You can check our Florida license, CCC1332453, at myfloridalicense.com. See prices and services from our <Link href="/" className={link}>roofing contractors in Jacksonville</Link>.</p>
        </div>
      </section>
    </>
  )
}
