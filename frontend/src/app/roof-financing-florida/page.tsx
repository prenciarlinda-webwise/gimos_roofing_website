import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FAQ from '@/components/FAQ'
import { getFinancingDisclosure } from '@/lib/financing'

export const metadata: Metadata = {
  title: { absolute: "Roof Financing in Florida for Homeowners - Gimo's Roofing" },
  description: "Roof financing Florida homeowners can use for roof replacement, repair, and siding, available on approved credit. Apply online or call (904) 606-5313.",
  openGraph: {
    title: "Roof Financing in Florida from Gimo's Roofing",
    description: "Finance a roof replacement, repair, or siding project in Jacksonville FL, on approved credit.",
    url: "https://www.gimosroofing.com/roof-financing-florida",
  },
  alternates: { canonical: "https://www.gimosroofing.com/roof-financing-florida" },
}

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'
const financingUrl = 'https://application.enerbank.com/#/link?spnum=8007747598&cid=118584&promo=DEL2625&loamt='
const phone = "(904) 606-5313"
const disclosure = getFinancingDisclosure()

const StarIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
)

const serviceAreas = [
  { name: "Jacksonville", slug: "roofing-jacksonville-fl", county: "Duval" },
  { name: "Jacksonville Beach", slug: "roofing-jacksonville-beach-fl", county: "Duval" },
  { name: "Atlantic Beach", slug: "roofing-atlantic-beach-fl", county: "Duval" },
  { name: "Neptune Beach", slug: "roofing-neptune-beach-fl", county: "Duval" },
  { name: "Riverside", slug: "roofing-riverside-fl", county: "Duval" },
  { name: "San Marco", slug: "roofing-san-marco-fl", county: "Duval" },
  { name: "Mandarin", slug: "roofing-mandarin-fl", county: "Duval" },
  { name: "Southside", slug: "roofing-southside-jax-fl", county: "Duval" },
  { name: "St. Augustine", slug: "roofing-st-augustine-fl", county: "St. Johns" },
  { name: "Ponte Vedra Beach", slug: "roofing-ponte-vedra-beach-fl", county: "St. Johns" },
  { name: "Nocatee", slug: "roofing-nocatee-fl", county: "St. Johns" },
  { name: "Orange Park", slug: "roofing-orange-park-fl", county: "Clay" },
  { name: "Fernandina Beach", slug: "roofing-fernandina-beach-fl", county: "Nassau" }
]

const serviceAreasByCounty = serviceAreas.reduce<Record<string, typeof serviceAreas>>((acc, area) => {
  (acc[area.county] = acc[area.county] || []).push(area)
  return acc
}, {})

const faqs = [
  { question: "What credit score do I need for roof financing in Florida?", answer: "The lender decides, and no score guarantees approval. Lenders usually look at your income and existing debt as well as your score. Applying is the way to find out what you qualify for." },
  { question: "Can I finance a roof repair, or only a full replacement?", answer: "You can apply to finance either one. Financing is available on approved credit for full roof replacements, roof repairs, emergency repairs, and siding work. Minimum loan amounts apply." },
  { question: "How do I apply for roof financing?", answer: "Apply online using the link on this page. The lender reviews your application and makes the credit decision. If you would rather talk first, call (904) 606-5313 and we will walk you through the steps." },
  { question: "Do I need a down payment to finance a roof?", answer: "That depends on the lender and your application. Ask whether a down payment is required before you sign." },
  { question: "Can I finance an emergency roof repair after storm damage?", answer: "Yes, on approved credit. We can tarp the roof first to stop the water, then help you look at insurance and financing for the permanent repair." },
  { question: "What should I ask before I sign a roof loan?", answer: "Ask for the APR, the length of the loan, the monthly payment, the total of all payments, and how early payoff works. If the loan has a promotional period, ask when interest starts and what happens if you still owe money when the period ends." },
  { question: "Is roof replacement tax deductible in Florida?", answer: "A standard roof replacement on a personal residence is generally not directly tax deductible. However, Energy Star-rated roofing products may qualify for the federal Energy Efficient Home Improvement Credit. Roof replacements on rental or business properties are typically depreciated as capital improvements. Always confirm with a tax professional." },
  { question: "What projects can I finance besides a new roof?", answer: "You can finance new construction roofing, major roof repairs, full roof replacements, siding installation, and siding repair projects, on approved credit." }
]

const faqSchema = {
  "@context": "https://schema.org",
  "@id": "https://www.gimosroofing.com/roof-financing-florida#faq",
  "@type": "FAQPage",
  "mainEntityOfPage": "https://www.gimosroofing.com/roof-financing-florida",
  "publisher": { "@id": "https://www.gimosroofing.com/#organization" },
  "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@id": "https://www.gimosroofing.com/roof-financing-florida#breadcrumb",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.gimosroofing.com" },
    { "@type": "ListItem", "position": 2, "name": "Roof Financing", "item": "https://www.gimosroofing.com/roof-financing-florida" }
  ]
}

export default function RoofFinancingFloridaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary to-secondary/90 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <nav className="text-sm mb-4">
                <Link href="/" className="text-gray-300 hover:text-primary">Home</Link>
                <span className="mx-2 text-gray-400">/</span>
                <span className="text-primary">Roof Financing</span>
              </nav>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Roof Financing in Florida from Gimo&apos;s Roofing</h1>
              <p className="text-lg text-gray-200 mb-6">
                Need roof financing in Florida? Gimo&apos;s Roofing offers financing through a lending partner, on approved credit, for roof replacement, roof repair, and siding projects across Duval, St. Johns, Clay, and Nassau counties.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a href={financingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto text-center font-bold">
                  Apply for Roof Financing
                </a>
                <a href={`tel:+19046065313`} className="btn bg-white text-secondary hover:bg-gray-100 w-full sm:w-auto text-center">
                  Call {phone}
                </a>
              </div>
            </div>
            <div className="rounded-2xl aspect-video overflow-hidden shadow-xl relative">
              <Image src="/images/residential-roofing-services-page.webp" alt="Roof financing Florida residential project" title="Roof financing Florida homeowners trust" fill className="object-cover" priority />
            </div>
          </div>
        </div>
      </section>

      {/* Review Ribbon */}
      <section className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-secondary">FL License #CCC1332453</span>
              <span className="text-gray-300">|</span>
              <div className="flex text-primary">
                <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
              </div>
              <span className="text-sm font-semibold text-secondary">5-Star Rated by Jacksonville Homeowners</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="https://maps.app.goo.gl/hC3XuE5pKA2ypPAQA" target="_blank" rel="noopener" title="View Gimo's Roofing Google Reviews">
                <Image src="/google-logo.png" alt="Read Gimo's Roofing reviews on Google" title="Google Reviews" width={80} height={28} className="h-7 w-auto object-contain" />
              </a>
              <a href="https://www.yelp.com/biz/gimos-renovation-and-roofing-jacksonville" target="_blank" rel="noopener" title="View Gimo's Roofing Yelp Reviews">
                <Image src="/yelp-logo.svg" alt="Read Gimo's Roofing reviews on Yelp" title="Yelp Reviews" width={70} height={28} className="h-7 w-auto object-contain" unoptimized />
              </a>
              <a href="https://www.thumbtack.com/fl/jacksonville/roofing/gimos-renovation-roofing/service/478820963508404237" target="_blank" rel="noopener" title="View Gimo's Roofing Thumbtack Reviews">
                <Image src="/thumbtack-logo.svg" alt="Read Gimo's Roofing reviews on Thumbtack" title="Thumbtack Reviews" width={36} height={36} className="h-7 w-auto object-contain" unoptimized />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">Roof Financing Options in Northeast Florida</h2>
            <p className="text-gray-600 max-w-3xl mx-auto mb-4">
              <strong>Gimo&apos;s Roofing offers roof financing through a lending partner, available on approved credit.</strong> Financing covers roof replacement, storm damage repair, and new construction roofing. <a href={estimateUrl} id="cta-snippet-financing-estimate" target="_blank" rel="noopener" className="text-primary font-semibold hover:underline">Get a free estimate</a> or call <a href="tel:+19046065313" id="cta-snippet-financing-call" className="text-primary font-semibold hover:underline">(904) 606-5313</a> to check your options.
            </p>
            <p className="text-gray-600 max-w-3xl mx-auto">
              A roof is a major investment, and not everyone wants to pay for it all at once. Financing lets you protect your home now and pay over time, whether you need a full roof replacement, a repair after storm damage, or roofing for a new build.
            </p>
            <p className="text-gray-600 max-w-3xl mx-auto mt-4">
              Searching for roofing companies with financing or roofing companies near me that finance the actual work, not just the pitch? Gimo&apos;s Roofing is a licensed contractor first, financing partner second: we do the roof, and the lender handles the loan, so there&apos;s one crew accountable for the work whether you pay cash or finance it.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-6 text-center">
              <p className="font-bold text-secondary mb-2">On Approved Credit</p>
              <p className="text-gray-600 text-sm">The lender reviews your application and sets your rate, term, and payment.</p>
            </div>
            <div className="card p-6 text-center">
              <p className="font-bold text-secondary mb-2">Roofing and Siding</p>
              <p className="text-gray-600 text-sm">Use financing for a replacement, a repair, siding, or a combined project.</p>
            </div>
            <div className="card p-6 text-center">
              <p className="font-bold text-secondary mb-2">One Crew Accountable</p>
              <p className="text-gray-600 text-sm">A licensed contractor does the work, whether you pay directly or finance it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">How Our Roof Financing Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Financing a roof replacement with Gimo&apos;s Roofing is straightforward. Here&apos;s what to expect from application to installation.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: "1", title: "Apply Online", description: "Complete the lender's online application. Have your project estimate handy." },
              { step: "2", title: "Get a Decision", description: "The lender reviews your application and shows you the rate, term, and payment you qualify for." },
              { step: "3", title: "Schedule Install", description: "Our crews begin work on your roof replacement, repair, or siding project in Jacksonville FL." },
              { step: "4", title: "Repay the Loan", description: "Make payments to the lender under the loan agreement you signed." }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary text-secondary font-bold rounded-full flex items-center justify-center mx-auto mb-3 text-xl">
                  {item.step}
                </div>
                <p className="font-bold text-secondary mb-1">{item.title}</p>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to compare */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">What to Check Before You Finance a Roof</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              The lender sets your rate, term, and payment based on your credit and the loan amount. Whichever roofing companies that finance you are comparing, get these three answers in writing.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'The Total Cost', text: 'Look at the APR and the total of all payments, not only the monthly amount. A longer loan can have a smaller payment and still cost more overall.' },
              { title: 'When Interest Starts', text: 'Some loans have a promotional period. Ask whether interest builds up during it, and what you owe if the balance is not paid off in time.' },
              { title: 'Early Payoff', text: 'If you expect insurance money or a tax refund, ask how paying the loan down early works before you sign.' },
            ].map((item) => (
              <div key={item.title} className="bg-secondary text-white p-6 border-t-8 border-primary">
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href={financingUrl} target="_blank" rel="noopener noreferrer" className="btn-notch bg-primary text-secondary hover:bg-primary-light">Apply for Financing</a>
          </div>
          {disclosure && <p id="financing-disclosure" className="mt-10 max-w-4xl mx-auto text-sm leading-relaxed text-gray-700 border border-gray-300 p-5">{disclosure}</p>}
        </div>
      </section>

      {/* What You Can Finance */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">What You Can Finance</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Financing is available on approved credit for the major exterior projects we offer.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/services/roof-replacement" className="card p-6 block">
              <h3 className="font-bold text-secondary mb-2 hover:text-primary">Roof Replacement Financing</h3>
              <p className="text-gray-600 text-sm">Full tear-off and replacement with shingle, metal, or tile roofing. Roof replacement financing near me search results usually lead to a broker; here it&apos;s the same contractor doing the install.</p>
            </Link>
            <Link href="/services/roof-repair" className="card p-6 block">
              <h3 className="font-bold text-secondary mb-2 hover:text-primary">Roof Repair Financing</h3>
              <p className="text-gray-600 text-sm">Spread the cost of a major roof repair over time, especially useful after storm damage in Jacksonville FL.</p>
            </Link>
            <Link href="/services/emergency-roof-repair" className="card p-6 block">
              <h3 className="font-bold text-secondary mb-2 hover:text-primary">Emergency Roof Repair</h3>
              <p className="text-gray-600 text-sm">Get emergency work done now, pay over time. Ideal while waiting on insurance payouts after hurricane or wind damage.</p>
            </Link>
            <Link href="/services/new-construction-roofing" className="card p-6 block">
              <h3 className="font-bold text-secondary mb-2 hover:text-primary">New Construction Roofing</h3>
              <p className="text-gray-600 text-sm">Finance roofing on new home builds or major additions across Northeast Florida.</p>
            </Link>
            <Link href="/services/siding-installation" className="card p-6 block">
              <h3 className="font-bold text-secondary mb-2 hover:text-primary">Siding Installation</h3>
              <p className="text-gray-600 text-sm">Combine new vinyl, Hardie board, or fiber cement siding with your roof financing plan.</p>
            </Link>
            <Link href="/services/siding-repair" className="card p-6 block">
              <h3 className="font-bold text-secondary mb-2 hover:text-primary">Siding Repair</h3>
              <p className="text-gray-600 text-sm">Cover storm-related siding repairs and major panel replacements under the same loan.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Tax Deduction */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">Is Roof Replacement Tax Deductible?</h2>
          </div>
          <div className="card p-8">
            <p className="text-gray-600 mb-4">
              This is one of the most common questions we hear from Florida homeowners considering a new roof. The short answer: a standard roof replacement on your primary residence is generally <strong>not directly tax deductible</strong>{' '}the year you install it. The IRS considers a new roof a capital improvement that adds to your home&apos;s cost basis (useful when you later sell the home).
            </p>
            <p className="text-gray-600 mb-4">
              That said, there are cases where tax benefits may apply:
            </p>
            <ul className="text-gray-600 space-y-2 mb-4">
              <li>&#8226; <strong>Energy Star-rated roofing products</strong> may qualify for the federal Energy Efficient Home Improvement Credit. Certain metal roofs with pigmented coatings and reflective asphalt shingles can qualify.</li>
              <li>&#8226; <strong>Rental or investment properties</strong> allow the cost of a new roof to be depreciated as a capital improvement over 27.5 years.</li>
              <li>&#8226; <strong>Home office deductions</strong> may allow a prorated portion of roof costs, based on the percentage of your home used exclusively for business.</li>
              <li>&#8226; <strong>Insurance-covered roof replacements</strong> after storm damage generally don&apos;t create a deduction, but the deductible portion you pay may count toward a casualty loss in federally declared disaster areas.</li>
            </ul>
            <p className="text-gray-600">
              Always confirm with a qualified tax professional before filing. For the latest federal guidance, visit <a href="https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">IRS.gov Energy Efficient Home Improvement Credit</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">Roof Financing Service Areas in Northeast Florida</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer roof financing across Duval, St. Johns, Clay, and Nassau counties, serving <Link href="/roofing-jacksonville-fl" className="text-primary hover:underline">Jacksonville</Link> and every surrounding community.
            </p>
          </div>
          <div className="space-y-8">
            {Object.entries(serviceAreasByCounty).map(([county, areas]) => (
              <div key={county}>
                <h3 className="text-lg md:text-xl font-bold text-primary mb-4 text-center md:text-left">{county} County</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {areas.map((area) => (
                    <Link key={area.slug} href={`/${area.slug}`} title={`Roof Financing in ${area.name}, FL`} className="group card hover:bg-primary p-4 text-center">
                      <span className="block text-sm font-semibold text-secondary group-hover:text-secondary">{area.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Gimo&apos;s Roofing Answers</span>
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-3">Roof Financing FAQ</h2>
          </div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Apply for Roof Financing?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Financing is available on approved credit. Apply online or call {phone} to talk with our team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={financingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary text-lg px-8 py-4">
              Apply for Roof Financing
            </a>
            <a href={estimateUrl} target="_blank" rel="noopener noreferrer" className="btn bg-white text-secondary hover:bg-gray-100 text-lg px-8 py-4">
              Get Free Estimate
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
