import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FAQ from '@/components/FAQ'
import AnswerTable from '@/components/AnswerTable'
import ServiceAreaLinks from '@/components/ServiceAreaLinks'
import { serviceGraph } from '@/lib/serviceSchema'
import VideoFeature from '@/components/VideoFeature'
import PageHero from '@/components/PageHero'
import ReviewRibbon from '@/components/ReviewRibbon'
import FinancingBand from '@/components/FinancingBand'
import ProcessSteps from '@/components/ProcessSteps'

export const metadata: Metadata = {
  title: { absolute: "Roof Replacement in Jacksonville FL - Gimo's Roofing" },
  description: "Roof replacement in Jacksonville FL from $7,900. Shingle, metal, tile, and flat roofs, with permits and inspections handled. FL CCC1332453. Call (904) 606-5313.",
  openGraph: {
    title: "Roof Replacement in Jacksonville FL - Gimo's Roofing",
    description: "Roof replacement in Jacksonville FL from $7,900. Shingle, metal, tile, and flat roofs, with permits and inspections handled. FL CCC1332453. Call (904) 606-5313.",
    url: "https://www.gimosroofing.com/services/roof-replacement",
  },
  alternates: { canonical: "https://www.gimosroofing.com/services/roof-replacement" },
}

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'
const financingUrl = 'https://application.enerbank.com/#/link?spnum=8007747598&cid=118584&promo=DEL2625&loamt='
const phone = "(904) 606-5313"

const signs = [
  { title: "Age of Roof", description: "Most roofs last 20-25 years. If yours is approaching this age, it may be time for replacement." },
  { title: "Missing Shingles", description: "Multiple missing or damaged shingles indicate your roof is failing and needs attention." },
  { title: "Sagging Roof Deck", description: "A sagging roof is a serious structural issue that requires immediate replacement." },
  { title: "Frequent Leaks", description: "If your leaking roof repair cost keeps climbing, a full replacement may be more cost-effective." },
  { title: "Storm Damage", description: "Severe storm damage often necessitates complete roof replacement rather than repairs." },
  { title: "Rising Energy Bills", description: "Poor roof insulation causes higher heating/cooling costs, a new roof improves efficiency." }
]

const benefits = [
  { title: "Increased Home Value", description: "A new roof can increase your home's value by up to $15,000 or more." },
  { title: "Energy Efficiency", description: "Modern roofing materials and proper ventilation reduce energy costs." },
  { title: "Enhanced Curb Appeal", description: "Transform your home's appearance with a fresh, new roof." },
  { title: "Peace of Mind", description: "New manufacturer and workmanship warranties protect your investment." }
]

const faqs = [
  { question: "How do I choose a reliable roof replacement contractor in Jacksonville?", answer: "A full reroof is the biggest roofing decision most homeowners make, so verify licensing before anything else. Gimo's Roofing is FL licensed (CCC1332453) and CertainTeed Certified, has replaced roofs across Jacksonville since 2001, and backs every install with manufacturer and workmanship warranties instead of a handshake promise. Call (904) 606-5313 for a free inspection." },
  { question: "How do I know if I need a roof replacement vs. repair?", answer: "Generally, if your roofing repairs cost exceeds 30% of a new roof's cost, or if your roof is over 20 years old with multiple issues, replacement is more cost-effective. We provide honest assessments during our free inspections." },
  { question: "What is the most expensive part of replacing a roof?", answer: "While shingles are the most visible cost, labor and structural decking repair are often the most expensive components. In Jacksonville, replacing rotted plywood (sheathing) damaged by humidity can significantly increase the total investment." },
  { question: "What is the cheapest way to replace a roof in Florida?", answer: "Opting for 3-tab asphalt shingles is the most budget-friendly option. However, for Florida weather, architectural shingles offer better wind resistance and long-term value for a slightly higher upfront cost." },
  { question: "How long does a typical roof replacement take?", answer: "Most residential roof replacements in Jacksonville take 1 to 3 days, depending on the roof's size and complexity. Weather delays (common in North Florida) can extend this timeframe." },
  { question: "Can you replace my roof while I'm living in the house?", answer: "Absolutely! Most homeowners stay in their homes during roof replacement. We work efficiently to minimize disruption and clean up thoroughly each day." },
  { question: "What happens to my old roofing materials?", answer: "We handle complete tear-off and disposal of your old roof. All debris is removed and we leave your property clean when the job is done." },
  { question: "Will my homeowner's insurance cover roof replacement?", answer: "If your roof was damaged by a covered event like a storm, insurance may cover replacement. We can help document damage and work with your insurance company." },
  { question: "How much does roof replacement cost in Jacksonville?", answer: "Shingle roofs in Jacksonville typically cost $7,900 to $20,000. Metal roofs run $15,000 to $35,000, and tile roofs run $18,000 to $50,000 or more. Factors include roof size, material choice, and complexity. We provide detailed written estimates." },
  { question: "Do you offer financing for roof replacement?", answer: "Yes, we offer financing on approved credit. The lender sets your rate, term, and payment. Apply online or during your consultation." },
  { question: "What roof material is best for Florida hurricanes?", answer: "Metal roofing offers the best hurricane performance with wind ratings up to 180 mph. Architectural shingles with proper installation can handle 130+ mph winds. Tile roofs are heavy and wind-resistant but individual tiles can break." },
  { question: "Will a new roof lower my insurance premiums?", answer: "Often, yes. A new roof, especially one meeting current Florida Building Code requirements, can significantly reduce insurance premiums. Impact-resistant materials may qualify for additional discounts. Check with your insurer for specifics." },
  { question: "Do I need a permit for roof replacement in Jacksonville?", answer: "Yes. Jacksonville requires a permit for a roof replacement. Duval County permit fees usually run about $125 to $300, depending on the job. We apply for the permit, schedule the inspections, and include the fee in our estimate." },
  { question: "What is the 25% rule for roof replacement in Florida?", answer: "If more than 25 percent of a roof is repaired or replaced within 12 months, Florida code can require the whole roof or roof section to meet current code. There is an exception. If your roof was built or replaced to the 2007 Florida Building Code or later, only the part being repaired has to meet current code. We check your permit history and tell you which rule applies." },
  { question: "What time of year is the cheapest to replace a roof in Florida?", answer: "Late fall through winter, roughly November to February, is usually the easiest and most affordable time to schedule a roof replacement in Northeast Florida because it falls outside peak hurricane season and summer demand. That said, a failing roof should not wait for a season. We offer financing so timing is driven by your roof's condition, not the calendar." },
  { question: "Is $25,000 a lot for a new roof?", answer: "For a large or two-story Jacksonville home, $25,000 is within the normal range. Most asphalt shingle replacements here run about $4.50 to $8.00 per square foot, so a 3,000 square foot roof can reach $20,000 to $25,000, and tile or metal roofing costs more. We provide a written, itemized quote so you can see exactly what drives the price." }
]


const pageSchema = serviceGraph({ path: '/services/roof-replacement', name: "Roof Replacement", title: "Roof Replacement in Jacksonville FL - Gimo's Roofing", description: metadata.description as string, faqs })

export default function RoofReplacementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <PageHero
        image="/images/residential-shingle-reroof-in-progress-jacksonville-fl.webp"
        alt="Gimo's Roofing crew replacing the shingle roof on a Jacksonville FL home"
        imageTitle="Roof Replacement in Jacksonville FL"
        imagePosition="object-top"
        eyebrow={
          <nav aria-label="Breadcrumb" className="text-sm font-medium mb-2">
            <Link href="/" className="text-gray-600 hover:underline">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/services" className="text-gray-600 hover:underline">Services</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-secondary">Roof Replacement</span>
          </nav>
        }
        title="Roof Replacement in Jacksonville FL"
        formLocation="Jacksonville"
        formHeading="Get a Free Roof Replacement Quote"
        formService="Roofing - Replacement"
      >
        <p className="text-lg text-gray-600">Gimo&apos;s Roofing replaces shingle, metal, tile, and flat roofs in Jacksonville, starting at $7,900. We tear off the old roof, repair bad decking, pull the permit, and haul everything away. Most homes take 1 to 3 days. We&apos;re licensed in Florida (CCC1332453) and rated 5.0 across 121 Google reviews.</p>
      </PageHero>

      <ReviewRibbon />

      <AnswerTable
        id="costs"
        heading="2026 Roof Replacement Costs in Jacksonville"
        columns={["Material", "Price per sq ft installed", "Typical home total", "Expected life"]}
        rows={[
          ["Architectural shingles", "$4.50 to $8.00", "$7,900 to $20,000", "20 to 30 years"],
          ["Metal", "$8.50 to $15.00", "$15,000 to $35,000", "40 to 70 years"],
          ["Clay or concrete tile", "$11.00 to $22.00", "$18,000 to $50,000+", "50 years or more"],
          ["TPO flat roof", "$7.00 to $13.00", "Priced by roof area", "15 to 30 years"],
        ]}
        note={<>Size, pitch, tear-off layers, and decking repairs set the final price. <Link href="/blog/roof-replacement-cost-jacksonville-fl" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">See what a new roof costs by home size</Link>. <a href={estimateUrl} id="cta-snippet-replacement-estimate" target="_blank" rel="noopener" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">Get a free estimate</a> or call <a href="tel:+19046065313" id="cta-snippet-replacement-call" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">(904) 606-5313</a>.</>}
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
              <p className="text-lg text-gray-700">Gimo&apos;s Roofing handles complete roof replacement for shingle, tile, and metal roofs across Duval, St. Johns, Clay, and Nassau counties. We offer storm damage roofing replacement with insurance assistance, residential roofing installation expertise, and financing on approved credit.</p>
              <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
                <Image src="/images/roof-replacement.webp" alt="Shingle roof replacement Jacksonville FL" title="Shingle roof replacement Jacksonville FL" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
            </div>
        </div>
      </section>

      {/* Replacement Types Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Roof Replacement Types We Install</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Gimo&apos;s Roofing delivers roof replacement in Jacksonville FL for every home style, with complete tear-off and installation backed by manufacturer warranties. From architectural shingles to standing seam metal, our roofing replacement options are built for Northeast Florida weather.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Shingle Roof Replacement</h3>
              <p className="text-gray-600 text-sm mb-3">Architectural and 3-tab shingle replacement. Most affordable option with 25-30 year warranties.</p>
              <p className="text-primary font-semibold text-sm">From $7,900</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Tile Roof Replacement</h3>
              <p className="text-gray-600 text-sm mb-3">Clay and concrete tile replacement. 50+ year lifespan. Ideal for Mediterranean and Spanish-style homes.</p>
              <p className="text-primary font-semibold text-sm">From $18,000</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Metal Roof Replacement</h3>
              <p className="text-gray-600 text-sm mb-3">Standing seam and metal shingle options. 40-70 year lifespan. Hurricane-rated to 180 mph.</p>
              <p className="text-primary font-semibold text-sm">From $15,000</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Storm Damage Roof Replacement</h3>
              <p className="text-gray-600 text-sm mb-3">Insurance claim assistance. Emergency tarping. Complete documentation for adjusters.</p>
              <p className="text-primary font-semibold text-sm">Insurance Accepted</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Material Sections */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Roofing Materials In-Depth</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Understanding the differences between roofing materials helps you make the best choice for your home, budget, and Jacksonville&apos;s climate.</p>
          </div>

          <div className="space-y-8">
            {/* Shingle Roofing */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center py-4">
              <div className="relative aspect-[4/3] overflow-hidden border-b-8 border-primary">
                <Image src="/images/two-story-home-roof-replacement.webp" alt="Two-story Jacksonville FL home with a new shingle roof" title="Two-story Jacksonville FL home with a new shingle roof" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">Asphalt Shingle Roofing</h3>
                  <p className="text-gray-600 mb-4">Asphalt shingles remain the most popular roofing choice in Jacksonville, covering over 80% of homes. Modern architectural shingles (also called dimensional or laminate shingles) offer significant improvements over older 3-tab designs, including better wind resistance, longer warranties, and more attractive dimensional appearance.</p>
                  <p className="text-gray-600 mb-4">We install shingles from GAF, Owens Corning, CertainTeed, and other premium manufacturers. As a certified <Link href="/" className="text-primary hover:underline">Jacksonville roofing company</Link>, our crews qualify your roof for enhanced warranty coverage. Proper installation is critical in Florida&apos;s climate, so we use 6-nail patterns, starter strips, and ice/water shield at vulnerable areas. For homeowners weighing options, our <Link href="/blog/architectural-shingles-vs-3-tab-jacksonville" className="text-primary hover:underline">architectural vs 3-tab shingles guide</Link>{' '}compares both.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong> $8,000-$15,000 for average Jacksonville homes (1,800-2,200 sq ft roof). Premium designer shingles cost more. <Link href="/roof-financing-florida" className="text-primary hover:underline">Roof financing options</Link>{' '}are available on approved credit.</p>
                <h4 className="font-bold text-secondary mt-6 mb-2">Shingle Options</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="font-semibold text-sm">3-Tab Shingles</p>
                      <p className="text-gray-600 text-sm">Budget option. 20-25 year warranty. Basic appearance.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Architectural Shingles</p>
                      <p className="text-gray-600 text-sm">Most popular. 30-year warranty. Dimensional look.</p>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Premium/Designer</p>
                      <p className="text-gray-600 text-sm">Luxury appearance. 50-year warranty. Mimics slate/wood.</p>
                    </div>
                  </div>
              </div>
            </div>

            {/* Metal Roofing */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center py-4">
              <div className="relative aspect-[4/3] lg:order-2 overflow-hidden border-b-8 border-primary">
                <Image src="/images/metal-roof-installation-jacksonville-fl-3.webp" alt="Brown standing seam metal roof in Jacksonville FL" title="Brown standing seam metal roof in Jacksonville FL" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">Metal Roofing</h3>
                  <p className="text-gray-600 mb-4">Metal roofing is increasingly popular in Jacksonville for its exceptional durability and hurricane performance. Standing seam metal roofs are rated for winds up to 180 mph, well above Florida Building Code requirements, dramatically reducing the need for <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair in Jacksonville FL</Link>{' '}after storms. Metal reflects heat, reducing cooling costs by 10-25%.</p>
                  <p className="text-gray-600 mb-4">We install standing seam (concealed fastener) and exposed fastener metal systems in steel and aluminum. Standing seam is premium but offers superior performance and aesthetics. Metal shingles provide the look of traditional shingles with metal durability. For coastal properties, we recommend aluminum or galvalume-coated steel to resist salt corrosion.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong>{' '}Standing seam: $15,000-$30,000. Metal shingles: $12,000-$22,000 for average homes.</p>
                <h4 className="font-bold text-secondary mt-6 mb-2">Metal Benefits</h4>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                    <li>&#8226; 40-70 year lifespan</li>
                    <li>&#8226; Up to 180 mph wind rating</li>
                    <li>&#8226; Class A fire rating</li>
                    <li>&#8226; 10-25% energy savings</li>
                    <li>&#8226; Minimal maintenance</li>
                    <li>&#8226; Insurance discounts</li>
                    <li>&#8226; 100% recyclable</li>
                  </ul>
              </div>
            </div>

            {/* Tile Roofing */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center py-4">
              <div className="relative aspect-[4/3] overflow-hidden border-b-8 border-primary">
                <Image src="/images/tile-roof-close-up-jacksonville-fl.webp" alt="Concrete tile roof close-up in Jacksonville FL" title="Concrete tile roof close-up in Jacksonville FL" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">Tile Roofing</h3>
                  <p className="text-gray-600 mb-4">Tile roofs are prized for their distinctive appearance and exceptional longevity. Concrete and clay tiles can last 50-100 years when properly installed and maintained. They&apos;re especially popular in upscale Jacksonville neighborhoods and communities with Mediterranean or Spanish architectural styles, including our <Link href="/roofing-ponte-vedra-beach-fl" className="text-primary hover:underline">Ponte Vedra Beach service area</Link>.</p>
                  <p className="text-gray-600 mb-4">Tile roofs require stronger roof framing due to their weight (900-1,200 lbs per 100 sq ft). Not all homes can support tile without structural reinforcement. The underlayment beneath tile is critical in Florida&apos;s climate and typically needs replacement every 20-25 years, even when the tiles remain intact.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong>{' '}Concrete tile: $18,000-$30,000. Clay tile: $25,000-$45,000+ for average homes.</p>
                <h4 className="font-bold text-secondary mt-6 mb-2">Tile Considerations</h4>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                    <li>&#8226; 50-100 year tile lifespan</li>
                    <li>&#8226; Heavy, requires strong framing</li>
                    <li>&#8226; Individual tiles can break</li>
                    <li>&#8226; Underlayment replacement needed</li>
                    <li>&#8226; Higher installation cost</li>
                    <li>&#8226; Premium appearance</li>
                    <li>&#8226; Great resale value</li>
                  </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Permits, the 25% rule, and insurance credits */}
      <section className="py-16 bg-white" id="permits">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title mb-8">Permits, the 25% Rule, and Insurance Credits</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <h3 className="text-xl font-bold text-secondary mb-2">Duval County Permit Fees</h3>
              <p className="text-gray-600">A roof replacement needs a permit. Fees usually run about $125 to $300, depending on the job, and the beach cities set their own. We apply for it, meet the inspector, and include the fee in your estimate.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary mb-2">The Florida 25% Rule</h3>
              <p className="text-gray-600">Repairing more than 25% of a roof within 12 months can mean the whole roof must meet current code. Roofs built or replaced to the 2007 Florida Building Code or later are exempt. Read <Link href="/blog/25-percent-roof-rule-florida" className="text-primary hover:underline">how the 25% rule works</Link>.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary mb-2">Wind Mitigation Discounts</h3>
              <p className="text-gray-600">Florida insurers offer credits for roofs built to resist wind. A new roof with stronger decking nails and a sealed deck may lower your premium. We give you photos for the <Link href="/services/roof-inspection" className="text-primary hover:underline">wind mitigation inspection</Link>.</p>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-bold text-secondary mb-3">What Affects Your Price</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="font-semibold text-sm text-secondary">Roof Size</p>
                <p className="text-gray-600 text-sm">Larger roofs cost more. Price is based on squares (100 sq ft).</p>
              </div>
              <div>
                <p className="font-semibold text-sm text-secondary">Roof Complexity</p>
                <p className="text-gray-600 text-sm">Multiple peaks, valleys, and angles increase labor costs.</p>
              </div>
              <div>
                <p className="font-semibold text-sm text-secondary">Decking Condition</p>
                <p className="text-gray-600 text-sm">Rotted plywood must be replaced. Common in Jacksonville&apos;s humidity.</p>
              </div>
              <div>
                <p className="font-semibold text-sm text-secondary">Material Choice</p>
                <p className="text-gray-600 text-sm">Premium materials and colors cost more than standard options.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinancingBand heading="Roof Replacement Financing" covers="roof replacement" applyId="cta-roof-replacement-financing-apply" />

      {/* Installation Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="section-title mb-3">Our Roof Replacement Process</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">A complete roof replacement involves careful preparation, quality installation, and thorough cleanup. Here&apos;s what to expect.</p>
          </div>
          <ProcessSteps
            steps={[
              { title: "Inspection", text: <>Free roof inspection, measurements, and detailed written roof estimate with material options.</> },
              { title: "Preparation", text: <>We order materials, pull permits, and schedule your installation date.</> },
              { title: "Tear-Off", text: <>Complete removal of old roofing. Inspection and repair of decking as needed.</> },
              { title: "Installation", text: <>New underlayment, flashing, and roofing materials installed to manufacturer specs.</> },
              { title: "Final Inspection", text: <>Thorough cleanup, final walkthrough, warranty registration, and permit inspection.</> },
            ]}
          />
        </div>
      </section>

      {/* Why Replacements Fail */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Why Roof Replacements Fail</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Not all replacements are equal. We regularly get called out to fix roofs another crew installed within the last few years. Here&apos;s what usually went wrong.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-3">Skipping the Tear-Off</h3>
              <p className="text-gray-600">Nailing new shingles over an old layer is faster and cheaper, but it traps moisture between the layers, hides deck damage, and voids most manufacturer warranties outright. We tear off to the deck on every replacement.</p>
            </div>
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-3">Wrong Nail Pattern</h3>
              <p className="text-gray-600">A 4-nail pattern is faster to install than the 6-nail pattern Florida&apos;s wind zones actually require. That difference is invisible at handoff and becomes obvious the first time a storm rolls through.</p>
            </div>
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-3">Skipping Ice-and-Water Shield at Valleys</h3>
              <p className="text-gray-600">Florida doesn&apos;t get ice, but the same peel-and-stick membrane is critical protection against wind-driven rain at valleys and eaves. Skipping it to save material cost is a common corner cut that shows up as a leak within a year or two.</p>
            </div>
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-3">Ignoring Attic Ventilation</h3>
              <p className="text-gray-600">A brand-new roof installed over a poorly ventilated attic still traps heat and moisture underneath it, which shortens the life of the shingles just installed. We check and correct ventilation as part of every replacement, not as an upsell after the fact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Signs You Need Replacement */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h2 className="section-title mb-3">Signs You Need a Roof Replacement</h2>
              <p className="text-gray-600">Not sure if you need a replacement? Here are common indicators that your roof has reached the end of its lifespan. If most issues are minor, comparing your roof repair price against the full replacement cost can help you decide, and our <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair service in Jacksonville, FL</Link>{' '}may be the better fit.</p>
            </div>
            <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
              <Image src="/images/residential-roofing-services-page.webp" alt="Shingle roof replacement in progress on a Jacksonville FL home" title="Shingle roof replacement in progress in Jacksonville FL" fill className="object-cover" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {signs.map((sign) => (
              <div key={sign.title} className="card p-6">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="font-bold text-secondary mb-2">{sign.title}</h3>
                <p className="text-gray-600 text-sm">{sign.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-4">Benefits of Roof Replacement</h2>
              <p className="text-gray-600 mb-6">A new roof is one of the best investments you can make in your home. Here&apos;s what you gain:</p>
              <div className="space-y-4">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-secondary">{benefit.title}</p>
                      <p className="text-gray-600 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
              <Image src="/images/residential-shingle-reroof-dumpster-jacksonville-fl.webp" alt="Completed shingle roof replacement on a Jacksonville FL home" title="Completed roof replacement in Jacksonville FL" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <VideoFeature id="UZGv05NUV9k" page="/services/roof-replacement" heading="Watch a Jacksonville Roof Replacement" className="bg-white">
        <p>See one of our crews replace a roof in Jacksonville, from tear-off to new shingles.</p>
        <p>A crew leader checks the decking once the old roof is off. If boards are rotten, we show you photos before replacing them.</p>
      </VideoFeature>

      <ServiceAreaLinks
        heading="Where We Replace Roofs"
        intro="We replace roofs on houses, townhomes, and small commercial buildings."
        cities={[{"href": "/roofing-ponte-vedra-beach-fl", "label": "Roof replacement in Ponte Vedra Beach", "text": "Tile, metal, and HOA approvals in 32082."}, {"href": "/roofing-orange-park-fl", "label": "Roof replacement in Orange Park", "text": "Oak limbs, clogged valleys, and Clay County permits."}, {"href": "/roofing-st-augustine-fl", "label": "Roof replacement in St. Augustine", "text": "Historic homes and St. Johns County suburbs."}]}
        siblings={[{"href": "/services/roof-repair", "label": "roof repair"}, {"href": "/services/metal-roofing", "label": "metal roofing"}, {"href": "/services/roof-inspection", "label": "roof inspection"}]}
      />

      {/* Related Resources */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Roof Replacement Resources</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Learn more about roof replacement costs, materials, and financing options.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/blog/roof-replacement-cost-jacksonville-fl" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Replacement Cost Guide</h3>
              <p className="text-gray-600 text-sm">Complete pricing breakdown for roof replacement in Jacksonville including materials and labor.</p>
            </Link>
            <Link href="/blog/roofing-financing-options-jacksonville" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Replacement Financing Options</h3>
              <p className="text-gray-600 text-sm">Explore financing options for your new roof, available on approved credit.</p>
            </Link>
            <Link href="/blog/best-roofing-materials-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Best Roofing Materials for Florida</h3>
              <p className="text-gray-600 text-sm">Compare shingles, metal, tile, and flat roof options for Florida&apos;s climate.</p>
            </Link>
            <Link href="/blog/how-long-does-roof-last-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">How Long Does a Roof Last in Florida?</h3>
              <p className="text-gray-600 text-sm">Understand roof lifespan expectations for different materials in Florida&apos;s climate.</p>
            </Link>
            <Link href="/blog/roof-repair-vs-replacement-jacksonville" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Repair vs Replacement Guide</h3>
              <p className="text-gray-600 text-sm">Not sure if you need repair or replacement? This guide helps you decide.</p>
            </Link>
            <Link href="/blog/roof-warranty-guide-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Warranty Guide</h3>
              <p className="text-gray-600 text-sm">Understand manufacturer warranties and workmanship guarantees for your new roof.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Gimo&apos;s Roofing Answers</span>
            <h2 className="section-title mb-3">Roof Replacement FAQ</h2>
          </div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title mb-3">Ready for a New Roof?</h2>
          <p className="text-secondary/80 mb-6">Get a free, no-obligation roof estimate for your roof replacement project today.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={estimateUrl} target="_blank" rel="noopener noreferrer" className="btn-notch bg-secondary text-white hover:bg-secondary-light">Get Your Free Estimate</a>
            <a href={financingUrl} target="_blank" rel="noopener noreferrer" className="btn-notch bg-white text-secondary hover:bg-gray-100">Apply for Financing</a>
          </div>
        </div>
      </section>
    </>
  )
}
