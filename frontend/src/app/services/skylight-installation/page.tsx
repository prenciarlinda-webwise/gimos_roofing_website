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
  title: { absolute: "Skylight Installation Jacksonville FL - Gimo's Roofing" },
  description: "Skylight installation in Jacksonville FL from $1,200. Roofers cut, flash, and seal new skylights and repair leaking ones. Call (904) 606-5313.",
  openGraph: {
    title: "Skylight Installation Jacksonville FL - Gimo's Roofing",
    description: "Skylight installation in Jacksonville FL from $1,200. Roofers cut, flash, and seal new skylights and repair leaking ones. Call (904) 606-5313.",
    url: "https://www.gimosroofing.com/services/skylight-installation",
    images: ["https://www.gimosroofing.com/images/two-story-home-skylights-roof.webp"],
  },
  alternates: { canonical: "https://www.gimosroofing.com/services/skylight-installation" },
}

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'
const financingUrl = 'https://application.enerbank.com/#/link?spnum=8007747598&cid=118584&promo=DEL2625&loamt='
const phone = "(904) 606-5313"

const faqs = [
  { question: "Where can I find skylight installation near me in Jacksonville?", answer: "Gimo's Roofing installs and repairs skylights across Jacksonville and Northeast Florida, including Duval, St. Johns, Clay, and Nassau counties. As a licensed roofing contractor (FL CCC1332453), we handle the roofing integration and flashing, the part that determines whether a skylight leaks or not." },
  { question: "How much does skylight installation cost?", answer: "Skylight installation in Jacksonville typically runs $1,200 to $3,500 per skylight installed, depending on the skylight type, size, and whether it's a new opening or a roof-window replacement. Fixed skylights cost less than venting or tubular models with remote controls." },
  { question: "Why do skylights leak?", answer: "Nearly all skylight leaks trace back to the flashing where the skylight meets the roofing material, not the glass itself. Improper step flashing, deteriorated sealant, or a skylight installed without integrating it into the shingle courses correctly all let water in. This is why skylight installation should be done by a roofer, not a window installer." },
  { question: "Can you replace an old leaking skylight?", answer: "Yes. We remove the old unit, inspect and repair the deck underneath for any water damage, and install a new skylight with properly stepped flashing. Most leaking skylights we replace were installed with inadequate flashing or sealant-only installations." },
  { question: "What type of skylight is best for Florida homes?", answer: "Impact-rated, low-E glass skylights are the best fit for Jacksonville. Low-E coatings cut solar heat gain, which matters in Florida's climate, and impact-rated glass holds up to hurricane-season debris. Venting skylights add natural airflow but cost more and need more careful flashing." },
  { question: "Do skylights add value to a home?", answer: "Skylights add natural light and can make a room feel larger, which is attractive to buyers, but the value depends heavily on installation quality. A properly flashed, energy-efficient skylight is a plus. A leak-prone one is a liability during a home sale." },
  { question: "Can you install a skylight during a roof replacement?", answer: "Yes, and it's often the best time to do it. Adding or replacing a skylight during a full roof replacement means the flashing integrates with new roofing material from the start, rather than being cut into an existing roof." },
  { question: "Do you repair skylight leaks without replacing the unit?", answer: "Often, yes. If the glass and frame are in good condition, we can often fix a leak by re-flashing and re-sealing the skylight rather than replacing the whole unit, saving significant cost over full replacement." }
]

const pageSchema = serviceGraph({ path: '/services/skylight-installation', name: "Skylight Installation", title: "Skylight Installation Jacksonville FL - Gimo's Roofing", description: metadata.description as string, faqs })


export default function SkylightInstallationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <PageHero
        image="/images/two-story-home-skylights-roof.webp"
        alt="Skylights installed on a two-story Jacksonville FL home roof"
        imageTitle="Skylight Installation in Jacksonville FL"
        imagePosition="object-center"
        eyebrow={
          <nav aria-label="Breadcrumb" className="text-sm font-medium mb-2">
            <Link href="/" className="text-gray-600 hover:underline">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/services" className="text-gray-600 hover:underline">Services</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-secondary">Skylight Installation</span>
          </nav>
        }
        title="Skylight Installation in Jacksonville FL"
        formLocation="Jacksonville"
        formHeading="Get a Free Skylight Quote"
        formService="Skylight"
      >
        <p className="text-lg text-gray-600">Gimo&apos;s Roofing installs skylights in Jacksonville for about $1,200 to $3,500 each. Roofers do the cutting and flashing, because the flashing is what keeps the rain out. We also replace old skylights and fix leaking ones. We inspect the roof first and give you a written price. Florida license CCC1332453.</p>
      </PageHero>

      <ReviewRibbon />

      <AnswerTable
        id="costs"
        heading="Skylight Costs in Jacksonville"
        columns={["Skylight work", "Typical price", "Best for", "What it covers"]}
        rows={[
          ["Fixed skylight", "$1,200 to $2,000", "Light in halls, kitchens, and baths", "Skylight, flashing, and roof tie-in"],
          ["Opening skylight", "$2,000 to $3,500", "Rooms that need air and light", "Manual or remote opening, plus flashing"],
          ["Skylight leak repair", "$500 to $800", "Stains or drips near the frame", "New flashing and seals around the old unit"],
        ]}
        note={<>Roof pitch, size, and whether we cut a new opening change the price. <a href={estimateUrl} id="cta-snippet-skylight-estimate" target="_blank" rel="noopener" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">Get a free estimate</a> or call <a href="tel:+19046065313" id="cta-snippet-skylight-call" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">(904) 606-5313</a>.</>}
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-10">
              <p className="lg:col-span-2 text-lg text-gray-700">Looking for skylight installation near me in Jacksonville? Gimo&apos;s Roofing installs and repairs skylights with roofer-grade flashing, the detail that actually determines whether a skylight leaks. Impact-rated, energy-efficient options built for Florida&apos;s sun and storms.</p>
              <div className="self-start bg-gray-50 border-l-4 border-primary p-6 text-secondary">
                <ul className="space-y-3 font-medium">
                  <li className="flex items-start gap-3"><span className="text-primary font-bold" aria-hidden="true">&#10003;</span> New skylight installation and replacement</li>
                  <li className="flex items-start gap-3"><span className="text-primary font-bold" aria-hidden="true">&#10003;</span> Leak repair and re-flashing</li>
                  <li className="flex items-start gap-3"><span className="text-primary font-bold" aria-hidden="true">&#10003;</span> Impact-rated, low-E glass options</li>
                  <li className="flex items-start gap-3"><span className="text-primary font-bold" aria-hidden="true">&#10003;</span> Licensed FL CCC1332453, CertainTeed Certified</li>
                </ul>
                <p className="mt-5 pt-4 border-t border-gray-200 text-sm text-gray-600">Free skylight estimates and financing available. Ivan, Owner. FL License CCC1332453.</p>
              </div>
            </div>
        </div>
      </section>

      {/* Why Flashing Matters */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-4">Why a Skylight Should Be Installed by a Roofer</h2>
              <p className="text-gray-600 mb-4">A skylight is a hole cut in your roof. The glass and frame rarely fail, what fails is the flashing where that opening meets the surrounding shingles or roofing material. That is a roofing detail, not a window detail, which is why skylights installed by window companies or general contractors leak far more often than ones integrated properly into the roof system. Skylights are installed by the licensed team behind our <Link href="/" className="text-primary hover:underline">roofing services in Jacksonville, FL</Link>{' '}across Duval County.</p>
              <p className="text-gray-600 mb-4">We step-flash every skylight into the surrounding shingle courses, the same technique we use around chimneys and other roof penetrations, rather than relying on sealant or a pre-fab flashing kit alone. Jacksonville&apos;s heavy rain and summer storms find any gap in that detail quickly.</p>
              <p className="text-gray-600">If you have an existing skylight that leaks, the fix is usually the flashing, not the glass. We inspect first and give you an honest answer on repair versus replacement, the same approach we use for <Link href="/services/chimney-repair" className="text-primary hover:underline">chimney flashing repair</Link>.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-secondary mb-4">Skylight Types We Install</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Fixed skylights:</strong>{' '}Do not open, lowest cost, simplest flashing detail</span></li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Venting skylights:</strong>{' '}Open manually or by remote for fresh airflow</span></li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Tubular skylights:</strong>{' '}Compact light tubes for smaller spaces like hallways and bathrooms</span></li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">&#8226;</span><span><strong>Impact-rated, low-E glass:</strong>{' '}Recommended for Florida sun and hurricane season</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Real Skylight Jobs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Real Jobs</span>
            <h2 className="section-title mb-3">Skylight Repair and Installation in Jacksonville, FL</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A look at the kind of skylight failures and installs we handle on Jacksonville roofs.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl overflow-hidden shadow-md">
              <div className="aspect-video relative">
                <Image src="/images/skylight-fix-jacksonville.webp" alt="Cracked skylight dome needing repair on a Jacksonville FL roof" title="Skylight repair in Jacksonville FL" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-4 bg-gray-50">
                <p className="font-bold text-secondary mb-1">Cracked skylight dome</p>
                <p className="text-gray-600 text-sm">A shattered dome like this lets rain straight into the attic. We inspect the flashing underneath before deciding between a repair and a full replacement.</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md">
              <div className="aspect-video relative">
                <Image src="/images/skylight-installation-jacksonville.webp" alt="Skylight opening cut and framed into a Jacksonville FL roof deck during installation" title="Skylight installation in Jacksonville FL" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-4 bg-gray-50">
                <p className="font-bold text-secondary mb-1">Opening framed for a new skylight</p>
                <p className="text-gray-600 text-sm">Old unit removed, deck checked for water damage, and the opening framed before we step-flash the new skylight into the surrounding shingles.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinancingBand heading="Skylight and Roof Financing" covers="skylight and roofing projects" applyId="cta-skylight-installation-financing-apply" />

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="section-title mb-3">Our Skylight Installation Process</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">From first call to finished install, here is what to expect.</p>
          </div>
          <ProcessSteps
            steps={[
              { title: "Contact us", text: <>Call (904) 606-5313 or request an estimate. Tell us if this is a new install, a replacement, or a leak repair.</> },
              { title: "Assess and quote", text: <>We check roof pitch, framing, and the best skylight location, then give you a firm written quote.</> },
              { title: "Install with proper flashing", text: <>We frame the opening if needed and step-flash the skylight into the surrounding roofing material.</> },
              { title: "Test and clean up", text: <>We confirm the flashing sheds water correctly, clean up all debris, and walk you through the warranty.</> },
            ]}
          />
        </div>
      </section>

      <ServiceAreaLinks
        heading="Where We Install Skylights"
        intro="It often costs less to add or replace a skylight while we are already replacing the roof."
        cities={[{"href": "/roofing-ponte-vedra-beach-fl", "label": "Skylights in Ponte Vedra Beach", "text": "Tile, metal, and HOA approvals in 32082."}, {"href": "/roofing-nocatee-fl", "label": "Skylights in Nocatee", "text": "Newer homes with HOA design rules."}, {"href": "/roofing-southside-jax-fl", "label": "Skylights in Southside", "text": "Homes, condos, and offices near Town Center."}]}
      />

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Gimo&apos;s Roofing Answers</span>
            <h2 className="section-title mb-3">Skylight Installation FAQ</h2>
          </div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Related Roofing Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Skylight work often overlaps with the rest of the roof. Here is how it fits together.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/services/roof-repair" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Repair</h3>
              <p className="text-gray-600 text-sm">Leak and flashing repair, including leaks that start at a skylight and travel across the deck.</p>
            </Link>
            <Link href="/services/roof-inspection" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Inspection</h3>
              <p className="text-gray-600 text-sm">Not sure if your skylight is the source of a leak? A free inspection finds the real cause.</p>
            </Link>
            <Link href="/roof-financing-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roofing Financing</h3>
              <p className="text-gray-600 text-sm">Financing for skylight and roof work together, available on approved credit.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Resources */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Skylight Resources</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Learn more about skylight installation costs and planning.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/blog/skylight-installation-guide-jacksonville" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Skylight Installation Cost Guide</h3>
              <p className="text-gray-600 text-sm">A deeper look at skylight types, costs, and what drives price in Jacksonville.</p>
            </Link>
            <Link href="/blog/second-story-addition-roofing" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Second-Story Addition Roofing</h3>
              <p className="text-gray-600 text-sm">Planning a remodel? How roof penetrations like skylights fit into a larger project.</p>
            </Link>
            <Link href="/blog/roof-flashing-types-purposes" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Flashing Types and Purposes</h3>
              <p className="text-gray-600 text-sm">Why flashing, not glass, is what determines whether a skylight leaks.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title mb-3">Ready for a Skylight That Doesn&apos;t Leak?</h2>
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
