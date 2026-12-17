import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FAQ from '@/components/FAQ'
import AnswerTable from '@/components/AnswerTable'
import ServiceAreaLinks from '@/components/ServiceAreaLinks'
import { serviceGraph } from '@/lib/serviceSchema'
import PageHero from '@/components/PageHero'
import ReviewRibbon from '@/components/ReviewRibbon'
import FinancingBand from '@/components/FinancingBand'
import ProcessSteps from '@/components/ProcessSteps'

export const metadata: Metadata = {
  title: { absolute: "Chimney Flashing Repair Jacksonville FL - Gimo's Roofing" },
  description: "Chimney flashing repair in Jacksonville FL. We stop leaks where the chimney meets the roof and replace rusted caps. Free estimates. Call (904) 606-5313.",
  openGraph: {
    title: "Chimney Flashing Repair Jacksonville FL - Gimo's Roofing",
    description: "Chimney flashing repair in Jacksonville FL. We stop leaks where the chimney meets the roof and replace rusted caps. Free estimates. Call (904) 606-5313.",
    url: "https://www.gimosroofing.com/services/chimney-repair",
    images: ["https://www.gimosroofing.com/images/chimney-cap-flashing-jacksonville-fl-2.webp"],
  },
  alternates: { canonical: "https://www.gimosroofing.com/services/chimney-repair" },
}

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'
const financingUrl = 'https://application.enerbank.com/#/link?spnum=8007747598&cid=118584&promo=DEL2625&loamt='
const phone = "(904) 606-5313"

const faqs = [
  { question: "Who repairs chimney flashing in Jacksonville?", answer: "A roofer does, because flashing is part of the roof. Gimo's Roofing is FL licensed (CCC1332453) and CertainTeed Certified, and our own crew does the work. Call (904) 606-5313 for a free inspection." },
  { question: "How much does chimney flashing repair cost in Jacksonville?", answer: "Chimney flashing repair usually runs $500 to $1,500, depending on chimney size and whether the decking underneath is damaged. A new chimney cap runs $150 to $500. We inspect first and give you a written price." },
  { question: "How much does a chimney cap replacement cost?", answer: "A new chimney cap typically costs $150 to $500 installed, depending on chimney size, material, and whether it is a single-flue or multi-flue cap. Stainless steel caps cost more upfront but resist Jacksonville's humidity and salt air better than galvanized steel, which is why we recommend stainless or copper for most coastal and near-coastal homes." },
  { question: "Why do I need a chimney cap?", answer: "A chimney cap keeps rain, wind-driven debris, birds, squirrels, and other animals out of the flue. Without one, water runs straight down the chimney interior, saturates the masonry from the inside, and accelerates spalling and mortar failure. On a wood-burning chimney, the cap's mesh sides also act as a spark arrestor. A missing or damaged cap is one of the most common causes of chimney leaks we find in Jacksonville." },
  { question: "What causes a chimney to leak?", answer: "Most chimney leaks come from failed flashing, a missing or rusted cap, or cracks in the crown and mortar. We fix the flashing, cap, and roof around the chimney. If the crown or mortar is the source, we show you photos so you can hire a mason." },
  { question: "What is chimney flashing and why does it fail?", answer: "Chimney flashing is the metal barrier where the chimney meets the roof deck, typically a combination of step flashing along the sides and counter-flashing embedded in the mortar joint. It fails when the metal corrodes, the sealant dries out and cracks, or the flashing was never properly stepped and sealed during the original install. Because it sits at a penetration point, failed chimney flashing is one of the most common sources of roof leaks we repair in Jacksonville." },
  { question: "Do you repair chimney brick, mortar, or crowns?", answer: "No. Brick, mortar, and crown repairs need a mason. We handle the roof side, which means the flashing, the cap, and the shingles and decking around the chimney. Many leaks blamed on brick turn out to be flashing, so it helps to have the roof checked first." },
  { question: "Can you remove a chimney when you replace the roof?", answer: "Often, yes. If you no longer use the chimney, ask about removing it above the roofline and closing the opening while the roof is off. We check how it was built before we price the work." },
  { question: "Do you repair chimney flashing on roofs you didn't install?", answer: "Yes. We repair flashing and caps on any Jacksonville home, no matter who installed the roof." }
]

const pageSchema = serviceGraph({ path: '/services/chimney-repair', name: "Chimney Flashing Repair", title: "Chimney Flashing Repair Jacksonville FL - Gimo's Roofing", description: metadata.description as string, faqs })


export default function ChimneyRepairPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <PageHero
        image="/images/chimney-flashing-worker-commercial-roof-florida.webp"
        alt="Roofer in a safety harness working near a white chimney on a Florida roof"
        imageTitle="Chimney Repair in Jacksonville FL"
        imagePosition="object-center"
        eyebrow={
          <nav aria-label="Breadcrumb" className="text-sm font-medium mb-2">
            <Link href="/" className="text-gray-600 hover:underline">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/services" className="text-gray-600 hover:underline">Services</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-secondary">Chimney Repair</span>
          </nav>
        }
        title="Chimney Flashing Repair in Jacksonville FL"
        formLocation="Jacksonville"
        formHeading="Get a Free Chimney Quote"
        formService="Chimney"
      >
        <p className="text-lg text-gray-600">Gimo&apos;s Roofing fixes leaks where chimneys meet the roof in Jacksonville. We replace failed flashing, rusted caps, and the shingles around them. Flashing repairs usually cost $500 to $1,500, and a new cap runs $150 to $500. We&apos;re roofers, so brick and mortar work goes to a mason. Florida license CCC1332453.</p>
      </PageHero>

      <ReviewRibbon />

      <AnswerTable
        id="costs"
        heading="Chimney Flashing and Cap Costs"
        columns={["Work", "Typical price", "Signs you need it", "What we do"]}
        rows={[
          ["Chimney flashing repair", "$500 to $1,500", "Ceiling stains near the chimney", "Replace step and counter flashing and seal it"],
          ["Chimney cap replacement", "$150 to $500", "Rust, missing cap, or rain in the flue", "Fit a stainless steel or copper cap"],
          ["Shingles and decking around the chimney", "Quoted after inspection", "Soft or lifted roof at the base", "Replace damaged decking, underlayment, and shingles"],
        ]}
        note={<>Cracked crowns, loose mortar, and damaged brick need a mason. We tell you if that is the source. <a href={estimateUrl} id="cta-snippet-chimney-estimate" target="_blank" rel="noopener" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">Get a free estimate</a> or call <a href="tel:+19046065313" id="cta-snippet-chimney-call" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">(904) 606-5313</a>.</>}
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-10">
              <p className="lg:col-span-2 text-lg text-gray-700">Gimo&apos;s Roofing repairs chimney flashing and replaces chimney caps across Jacksonville and Northeast Florida. Chimneys take the worst of Jacksonville&apos;s humidity, salt air, and summer storms, and a failed cap or flashing detail is one of the most common sources of a roof leak that shows up nowhere near the actual chimney. We diagnose the real cause first, then fix it.</p>
              <div className="self-start bg-gray-50 border-l-4 border-primary p-6 text-secondary">
                <ul className="space-y-3 font-medium">
                  <li className="flex items-start gap-3"><span className="text-primary font-bold" aria-hidden="true">&#10003;</span> Licensed FL CCC1332453 and insured</li>
                  <li className="flex items-start gap-3"><span className="text-primary font-bold" aria-hidden="true">&#10003;</span> Flashing, caps, and the roof around the chimney</li>
                  <li className="flex items-start gap-3"><span className="text-primary font-bold" aria-hidden="true">&#10003;</span> Free estimates and honest assessments</li>
                  <li className="flex items-start gap-3"><span className="text-primary font-bold" aria-hidden="true">&#10003;</span> CertainTeed Certified roofing contractor</li>
                </ul>
                <p className="mt-5 pt-4 border-t border-gray-200 text-sm text-gray-600">Free chimney estimates and financing available. Ivan, Owner. FL License CCC1332453.</p>
              </div>
            </div>
        </div>
      </section>

      {/* Why chimney maintenance matters in Jacksonville */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-4">Why Chimneys Fail Faster in Jacksonville</h2>
              <p className="text-gray-600 mb-4">A chimney is a masonry or metal structure sitting exposed on top of your roof, taking direct sun, driving rain, and salt air with no shingle or membrane protecting it the way the rest of the roof is protected. Jacksonville&apos;s combination of high humidity, more than 50 inches of annual rain, and a coastal air corridor that reaches well inland accelerates mortar breakdown, brick spalling, and corrosion on caps and flashing far faster than in drier climates. Chimney work is handled by the same crew behind our full range of <Link href="/" className="text-primary hover:underline">roofing in Jacksonville FL</Link>.</p>
              <p className="text-gray-600 mb-4">Most of the chimney leaks we diagnose are not coming from the flue itself. They come from a missing or rusted-through cap or flashing that has pulled away from the masonry at the roofline. Those leaks often show up as a stain on the ceiling or wall several feet from the actual chimney, which is why chimney problems get misdiagnosed as roof leaks, and roof leaks near the chimney get misdiagnosed as chimney problems, until someone traces the water to its actual source.</p>
              <p className="text-gray-600">We treat chimney and roof flashing as one system. If your leak is at the chimney, we check the cap, the flashing, and the shingles together, the same way we trace hidden leak sources during <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair in Jacksonville, FL</Link>.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-secondary mb-4">Where Chimney Leaks Start</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Missing or damaged cap:</strong>{' '}Rain runs straight down the flue and soaks the interior.</span></li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Cracked crown:</strong>{' '}Water enters at the top of the chimney. A mason repairs this.</span></li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Failed flashing:</strong>{' '}The chimney-to-roof seam opens where metal meets shingle.</span></li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Deteriorated mortar:</strong>{' '}Water soaks into open joints. A mason repairs this.</span></li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Spalling brick:</strong>{' '}A sign that water is already in the masonry. This one needs a mason.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Chimney Cap Replacement */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Chimney Cap Replacement</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">A missing or rusted-out cap is the single most common chimney problem we find in Jacksonville. It is also one of the least expensive fixes relative to the damage it prevents.</p>
          </div>

          <div className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center py-4">
              <div className="relative aspect-[4/3] overflow-hidden border-b-8 border-primary">
                <Image src="/images/chimney-cap-replacement-jacksonville-fl-2.webp" alt="Stainless steel chimney cap and chase cover on a Jacksonville FL home" title="Stainless steel chimney cap and chase cover on a Jacksonville FL home" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">Why a Cap Matters</h3>
                  <p className="text-gray-600 mb-4">The chimney cap covers the top of the flue and keeps rain, wind-driven debris, birds, squirrels, and other animals from getting into the chimney. Without one, water runs directly down the interior of the flue, saturating the masonry from the inside where you cannot see it happening. On wood-burning chimneys, the mesh sides of the cap also act as a spark arrestor and keep embers from landing on the roof.</p>
                  <p className="text-gray-600 mb-4">We see galvanized steel caps rust through after 10 to 15 years in Jacksonville&apos;s humidity and coastal air. Stainless steel and copper caps cost more upfront but resist that corrosion far longer, which usually makes them the better value for homes near the coast or the St. Johns River.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong> $150 to $500 installed, depending on chimney size, material, and whether the flue needs a single or multi-flue cap.</p>
                <h4 className="font-bold text-secondary mt-6 mb-2">Cap Materials</h4>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                    <li>&#8226; Stainless steel: best corrosion resistance</li>
                    <li>&#8226; Copper: premium look, very long life</li>
                    <li>&#8226; Galvanized steel: lower cost, shorter life</li>
                    <li>&#8226; Multi-flue caps for combined systems</li>
                  </ul>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center py-4">
              <div className="relative aspect-[4/3] lg:order-2 overflow-hidden border-b-8 border-primary">
                <Image src="/images/chimney-flashing-repair-riverside-fl.webp" alt="New black metal flashing where a shingle roof meets a brick chimney" title="New black metal flashing where a shingle roof meets a brick chimney" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">Chimney Flashing Repair</h3>
                  <p className="text-gray-600 mb-4">Chimney flashing is the metal barrier at the seam where the chimney meets the roof deck, usually step flashing along the sides and counter-flashing set into a mortar joint above it. It is one of the most failure-prone details on any roof because it combines a roof penetration, a material transition, and constant thermal movement in one spot.</p>
                  <p className="text-gray-600 mb-4">We reflash chimneys with corrosion-resistant metal, properly step and lace it into the shingle courses, and set counter-flashing into a fresh mortar reglet so it sheds water instead of relying on sealant alone. Sealant-only repairs are a short-term patch; a correctly stepped and counter-flashed chimney is the actual fix.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong> $500 to $1,500, depending on chimney size and the condition of the decking and shingles around it.</p>
                <h4 className="font-bold text-secondary mt-6 mb-2">Flashing at a Glance</h4>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                    <li>&#8226; Step flashing along the sides</li>
                    <li>&#8226; Counter-flashing set into mortar</li>
                    <li>&#8226; No reliance on sealant alone</li>
                    <li>&#8226; Common source of hidden leaks</li>
                  </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Chimney Work */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Recent Chimney Work in Jacksonville</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Chimney cap and flashing repairs completed on Jacksonville-area roofs.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
              <Image src="/images/chimney-cap-flashing-jacksonville-fl-2.webp" alt="Chimney vent cap and flashing repair on a Jacksonville FL roof" title="Chimney cap repair in Jacksonville FL" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            </div>
            <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
              <Image src="/images/chimney-cap-flashing-jacksonville-fl.webp" alt="Chimney flashing repair on a Jacksonville FL home" title="Chimney flashing repair in Jacksonville FL" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <FinancingBand heading="Chimney Repair Financing" covers="chimney and roof repairs" applyId="cta-chimney-repair-financing-apply" />

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="section-title mb-3">How We Repair Chimney Flashing</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">From first call to finished repair, here is what to expect when Gimo&apos;s Roofing handles your chimney.</p>
          </div>
          <ProcessSteps
            steps={[
              { title: "Contact us", text: <>Call (904) 606-5313 or request an estimate online. Tell us what you are seeing, a leak, visible damage, or a missing cap.</> },
              { title: "Inspect and diagnose", text: <>We check the cap, flashing, and roof together to find the actual source, not just the visible symptom.</> },
              { title: "Repair or replace", text: <>We replace the failed flashing or cap and any damaged shingles or decking around it. If the brick is the problem, we tell you.</> },
              { title: "Test and clean up", text: <>We confirm the repair sheds water correctly, clean up all debris, and explain any warranty and maintenance recommendations.</> },
            ]}
          />
        </div>
      </section>

      <ServiceAreaLinks
        heading="Where We Repair Chimney Flashing"
        intro="Older homes with brick chimneys need this most."
        cities={[{"href": "/roofing-riverside-fl", "label": "Chimney flashing in Riverside", "text": "Steep historic roofs and brick chimneys."}, {"href": "/roofing-san-marco-fl", "label": "Chimney flashing in San Marco", "text": "Tile roofs and flat sections behind parapets."}, {"href": "/roofing-st-augustine-fl", "label": "Chimney flashing in St. Augustine", "text": "Historic homes and St. Johns County suburbs."}]}
      />

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Gimo&apos;s Roofing Answers</span>
            <h2 className="section-title mb-3">Chimney Repair FAQ</h2>
          </div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Related Roofing Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Chimney flashing and leaks rarely stand alone. Here is how the rest of the roof fits together.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/services/roof-repair" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Repair</h3>
              <p className="text-gray-600 text-sm">Leak repair, shingle repair, and flashing repair, including leaks that start at the chimney and travel across the deck.</p>
            </Link>
            <Link href="/services/roof-waterproofing" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Waterproofing</h3>
              <p className="text-gray-600 text-sm">Coatings and sealant for flashing and penetrations, including the transitions around chimneys, skylights, and vents.</p>
            </Link>
            <Link href="/roof-financing-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roofing Financing</h3>
              <p className="text-gray-600 text-sm">Financing on approved credit, so chimney and roof work can move forward without waiting for damage to spread.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Resources */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Chimney and Roof Edge Resources</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Learn more about chimney flashing, roof-edge repair, and how our warranty works.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/blog/chimney-flashing-repair-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Chimney Flashing Repair Guide</h3>
              <p className="text-gray-600 text-sm">A deeper look at how failed chimney flashing causes roof leaks and how it&apos;s fixed.</p>
            </Link>
            <Link href="/blog/fascia-soffit-repair-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Fascia and Soffit Repair</h3>
              <p className="text-gray-600 text-sm">Protecting the roof edge, another common source of hidden water damage.</p>
            </Link>
            <Link href="/blog/roof-warranty-guide-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Warranty Guide</h3>
              <p className="text-gray-600 text-sm">What manufacturer and workmanship warranties actually cover, and what can void them.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title mb-3">Is Your Chimney Leaking?</h2>
          <p className="text-secondary/80 mb-6">Get a free estimate from a licensed, CertainTeed Certified Jacksonville roofing contractor. FL License CCC1332453.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={estimateUrl} target="_blank" rel="noopener noreferrer" className="btn-notch bg-secondary text-white hover:bg-secondary-light">Get Free Estimate</a>
            <a href={financingUrl} target="_blank" rel="noopener noreferrer" className="btn-notch bg-white text-secondary hover:bg-gray-100">Apply for Financing</a>
            <a href="tel:+19046065313" className="btn-notch bg-white text-secondary hover:bg-gray-100">Call (904) 606-5313</a>
          </div>
        </div>
      </section>
    </>
  )
}
