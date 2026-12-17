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

export const metadata: Metadata = {
  title: { absolute: "Commercial Roofing Jacksonville FL - Gimo's Roofing" },
  description: "Commercial roofing in Jacksonville FL for offices, hotels, retail, and warehouses. TPO, EPDM, metal, and repairs. Licensed FL CCC1332453. Call (904) 606-5313.",
  openGraph: {
    title: "Commercial Roofing Jacksonville FL - Gimo's Roofing",
    description: "Commercial roofing in Jacksonville FL for offices, hotels, retail, and warehouses. TPO, EPDM, metal, and repairs. Licensed FL CCC1332453. Call (904) 606-5313.",
    url: "https://www.gimosroofing.com/services/commercial-roofing",
  },
  alternates: { canonical: "https://www.gimosroofing.com/services/commercial-roofing" },
}

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'
const phone = "(904) 606-5313"

const roofingSystems = [
  { name: "TPO Roofing", description: "Single-ply membrane that reflects UV rays and reduces cooling costs. Excellent for Jacksonville's hot climate.", benefits: ["Energy efficient", "UV resistant", "Cost-effective", "Easy maintenance"] },
  { name: "EPDM Roofing", description: "Durable rubber roofing membrane known for its longevity and resistance to extreme weather.", benefits: ["Long lifespan", "Weather resistant", "Affordable", "Flexible"] },
  { name: "Metal Roofing", description: "Standing seam and other metal systems for commercial buildings requiring superior durability.", benefits: ["50+ year lifespan", "Hurricane rated", "Low maintenance", "Fire resistant"] },
  { name: "Modified Bitumen", description: "Multi-layer asphalt roofing system that provides excellent waterproofing and durability.", benefits: ["Superior waterproofing", "High durability", "Good for foot traffic", "Easy repairs"] }
]

const industries = ["Retail Stores", "Office Buildings", "Warehouses", "Restaurants", "Medical Facilities", "Churches", "Schools", "Industrial Buildings"]

const faqs = [
  { question: "How do I find commercial roofers near me in Jacksonville?", answer: "Gimo's Roofing is a local, FL-licensed commercial roofing contractor (CCC1332453) serving businesses across Duval, St. Johns, Clay, and Nassau counties. We're not a national franchise dispatching subcontractors, we're the Jacksonville crew that shows up and stands behind the work. Call (904) 606-5313." },
  { question: "Do you work on large commercial buildings?", answer: "Yes, we handle commercial roofing projects of all sizes, from small retail spaces to large warehouses and industrial facilities throughout Jacksonville." },
  { question: "Can you work around our business hours?", answer: "Absolutely. We understand that business disruption means lost revenue. We can schedule work during off-hours, weekends, or in phases to minimize impact on your operations." },
  { question: "Do you offer commercial roof maintenance plans?", answer: "Yes, we offer customized maintenance plans to extend your roof's lifespan and catch potential issues before they become costly problems. Plans include regular inspections, minor repairs, and priority emergency service." },
  { question: "How long does a commercial roof installation take?", answer: "Timeline varies based on building size and roofing system. A 10,000 sq ft TPO roof typically takes 3-5 days. Larger projects may take 1-3 weeks. We provide detailed project timelines during the estimate process." },
  { question: "What commercial roofing system is best for Jacksonville?", answer: "TPO and metal are most popular for Jacksonville's climate. TPO offers excellent UV resistance and energy efficiency. Metal provides superior durability and hurricane performance. The best choice depends on your building type, budget, and priorities." },
  { question: "How much does commercial roof replacement cost?", answer: "Commercial roofing typically costs $5 to $15 per square foot installed, depending on the system. TPO runs $7 to $13, EPDM $5 to $7, modified bitumen $6 to $10, and metal $8 to $15. Large projects often qualify for volume pricing." },
  { question: "Do you handle commercial roof repairs?", answer: "Yes, we repair all commercial roofing systems including TPO, EPDM, metal, modified bitumen, and built-up roofing. We offer emergency repairs for active leaks and scheduled repairs for non-urgent issues." },
  { question: "Can you install a new roof over the existing one?", answer: "Sometimes. If the existing roof has only one layer and the deck is in good condition, overlay may be possible. However, we generally recommend tear-off for better long-term performance and full warranty coverage." },
  { question: "What warranties do you offer on commercial roofs?", answer: "We offer manufacturer warranties ranging from 10-30 years depending on the system and installation type. Our workmanship warranty is 5-10 years. Extended warranties are available on qualifying projects." },
  { question: "Do commercial roofs require permits in Jacksonville?", answer: "Yes, Jacksonville requires permits for commercial roofing work. We handle all permitting, inspections, and code compliance. Our team is familiar with local requirements and ensures full compliance." },
  { question: "How often should commercial roofs be inspected?", answer: "We recommend semi-annual inspections (spring and fall) plus inspections after major storms. Regular inspections catch small problems before they become expensive repairs and help maximize roof lifespan." },
  { question: "Can you help with roof-related insurance claims?", answer: "Yes, we assist with storm damage documentation, insurance estimates, and adjuster meetings for commercial properties. We've helped many Jacksonville businesses navigate the claims process successfully." }
]


const pageSchema = serviceGraph({ path: '/services/commercial-roofing', name: "Commercial Roofing", title: "Commercial Roofing Jacksonville FL - Gimo's Roofing", description: metadata.description as string, faqs })

export default function CommercialRoofingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <PageHero
        image="/images/hotel-palms-commercial-roof-replacement-atlantic-beach-fl.webp"
        alt="Hotel Palms, a 1947 motor court hotel in Atlantic Beach FL, after a commercial roof replacement"
        imageTitle="Commercial Roofing in Jacksonville FL"
        imagePosition="object-center"
        eyebrow={
          <nav aria-label="Breadcrumb" className="text-sm font-medium mb-2">
            <Link href="/" className="text-gray-600 hover:underline">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/services" className="text-gray-600 hover:underline">Services</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-secondary">Commercial Roofing</span>
          </nav>
        }
        title="Commercial Roofing in Jacksonville FL"
        formLocation="Jacksonville"
        formHeading="Get a Commercial Roofing Quote"
        formService="Roofing - Commercial"
      >
        <p className="text-lg text-gray-600">Gimo&apos;s Roofing installs, repairs, and maintains commercial roofs in Jacksonville, including TPO, EPDM, modified bitumen, metal, and shingle. We plan the work around your tenants, guests, and hours. Our projects include Hotel Palms in Atlantic Beach and a Jacksonville post office. Florida license CCC1332453.</p>
      </PageHero>

      <ReviewRibbon />

      <AnswerTable
        id="costs"
        heading="Commercial Roofing Costs in Jacksonville"
        columns={["Roof system", "Typical price installed", "Best for", "Good to know"]}
        rows={[
          ["TPO", "$7 to $13 per sq ft", "Offices, retail, and restaurants", "White surface reflects heat, and seams are heat-welded"],
          ["EPDM", "$5 to $7 per sq ft", "Simple flat roofs on a budget", "Rubber sheet, easy to patch"],
          ["Modified bitumen", "$6 to $10 per sq ft", "Roofs with regular foot traffic", "Layered asphalt system"],
          ["Metal", "$8 to $15 per sq ft", "Sloped roofs and long service life", "Standing seam suits coastal wind"],
        ]}
        note={<>Large roofs often cost less per square foot. We inspect the roof and give you an itemized proposal. <a href={estimateUrl} id="cta-commercial-table-estimate" target="_blank" rel="noopener" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">Get a free estimate</a> or call <a href="tel:+19046065313" id="cta-commercial-table-call" className="text-secondary underline decoration-primary decoration-2 underline-offset-2">(904) 606-5313</a>.</>}
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <p className="max-w-4xl mx-auto text-center text-lg text-gray-700">Searching for commercial roofers near me in Jacksonville? Gimo&apos;s Roofing is the local commercial roofing contractor businesses across Duval, St. Johns, Clay, and Nassau counties trust, with TPO, EPDM, metal, and modified bitumen roofing. Installation, commercial roof repair Jacksonville, and long-term maintenance contracts available.</p>
            <div className="mt-10 grid md:grid-cols-2 gap-6">
              <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
                <Image src="/images/post-office-commercial-roof-jacksonville-fl.webp" alt="Completed commercial roofing project at a Jacksonville FL Post Office" title="Completed commercial roofing project at a Jacksonville FL Post Office" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
              <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
                <Image src="/images/commercial-motel-roof-replacement-in-progress-florida.webp" alt="Commercial motel roof replacement in progress in Florida" title="Commercial motel roof replacement in progress in Florida" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
            </div>
        </div>
      </section>

      {/* Roofing Systems Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Commercial Roofing Systems We Install</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Gimo&apos;s Roofing delivers commercial roofing in Jacksonville FL tailored to your building type, budget, and long-term goals. Our crews install and maintain every major flat and low-slope commercial roofing system used across Northeast Florida.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {roofingSystems.map((system) => (
              <div key={system.name} className="card p-6">
                <h3 className="text-xl font-bold text-secondary mb-2">{system.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{system.description}</p>
                <div className="flex flex-wrap gap-2">
                  {system.benefits.map((benefit) => (
                    <span key={benefit} className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">{benefit}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Roofing Systems */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Commercial Roofing Systems In-Depth</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Understanding the differences between commercial roofing systems helps you make the best choice for your building. Compare two of the most popular options in our <Link href="/blog/tpo-vs-epdm-roofing-florida" className="text-primary hover:underline">TPO vs EPDM roofing guide</Link>.</p>
          </div>

          <div className="space-y-8">
            {/* TPO */}
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold text-secondary mb-3">TPO (Thermoplastic Polyolefin)</h3>
                  <p className="text-gray-600 mb-4">TPO is the fastest-growing commercial roofing membrane in the U.S. This single-ply membrane combines the benefits of EPDM rubber and PVC roofing while avoiding their drawbacks. TPO reflects UV rays, keeping buildings cooler and reducing energy costs, which is especially valuable in Jacksonville&apos;s hot climate.</p>
                  <p className="text-gray-600 mb-4">TPO seams are heat-welded, creating a watertight bond stronger than the membrane itself. This eliminates the adhesive failures common with other systems. As a full-service <Link href="/" className="text-primary hover:underline">Jacksonville roofing company</Link>, we install TPO in white, tan, and gray, with white providing the best energy performance. Typical warranties range from 15-30 years.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong> $7 to $13 per square foot installed. Ideal for buildings under 5 stories.</p>
                </div>
                <div className="card p-6">
                  <h4 className="font-bold text-secondary mb-3">Best For</h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>&#8226; Retail buildings</li>
                    <li>&#8226; Office buildings</li>
                    <li>&#8226; Medical facilities</li>
                    <li>&#8226; New construction</li>
                    <li>&#8226; Energy-conscious owners</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* EPDM */}
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold text-secondary mb-3">EPDM (Ethylene Propylene Diene Monomer)</h3>
                  <p className="text-gray-600 mb-4">EPDM is a durable rubber roofing membrane with a 50+ year track record. It&apos;s extremely resistant to UV radiation, ozone, and weathering. EPDM is available in black (traditional) and white (reflective) options. The material remains flexible even in cold temperatures, making it resistant to cracking.</p>
                  <p className="text-gray-600 mb-4">EPDM can be installed fully adhered, mechanically attached, or ballasted. Seams are joined with adhesive or tape. While reliable, EPDM seams require periodic inspection and maintenance. The system handles ponding water well, making it suitable for flat roofs with drainage challenges.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong> $5-7 per square foot installed. Excellent for budget-conscious building owners.</p>
                </div>
                <div className="card p-6">
                  <h4 className="font-bold text-secondary mb-3">Best For</h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>&#8226; Warehouses</li>
                    <li>&#8226; Industrial buildings</li>
                    <li>&#8226; Budget projects</li>
                    <li>&#8226; Large flat roofs</li>
                    <li>&#8226; Low-traffic areas</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Metal */}
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold text-secondary mb-3">Commercial Metal Roofing</h3>
                  <p className="text-gray-600 mb-4">Metal roofing offers unmatched durability and hurricane performance for commercial buildings. Standing seam systems with concealed fasteners provide the best long-term performance, rated for winds exceeding 180 mph. Metal is ideal for sloped commercial roofs and buildings requiring maximum storm protection.</p>
                  <p className="text-gray-600 mb-4">We install steel, aluminum, and zinc metal roofing systems. Steel is most economical, and aluminum resists corrosion for coastal locations. Metal roofs reflect heat, reducing cooling costs, and last 40-70 years with minimal maintenance. They&apos;re also 100% recyclable at end of life.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong> $8-15 per square foot installed depending on panel type and material.</p>
                </div>
                <div className="card p-6">
                  <h4 className="font-bold text-secondary mb-3">Best For</h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>&#8226; Churches</li>
                    <li>&#8226; Schools</li>
                    <li>&#8226; Restaurants</li>
                    <li>&#8226; Sloped roofs</li>
                    <li>&#8226; Hurricane zones</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Modified Bitumen */}
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold text-secondary mb-3">Modified Bitumen</h3>
                  <p className="text-gray-600 mb-4">Modified bitumen is an evolution of built-up roofing (BUR) that uses factory-manufactured sheets rather than field-applied layers. The asphalt is modified with rubber or plastic polymers for improved flexibility and durability. It provides excellent waterproofing and handles foot traffic well.</p>
                  <p className="text-gray-600 mb-4">We install modified bitumen using torch-applied, cold-adhesive, or self-adhering methods. Multi-ply systems provide redundant waterproofing protection. Reflective coatings can be added to improve energy efficiency. Modified bitumen is well-suited for buildings requiring regular roof access for equipment maintenance.</p>
                  <p className="text-gray-600"><strong>Typical cost:</strong> $6-10 per square foot installed for 2-3 ply systems.</p>
                </div>
                <div className="card p-6">
                  <h4 className="font-bold text-secondary mb-3">Best For</h4>
                  <ul className="text-gray-600 text-sm space-y-2">
                    <li>&#8226; Buildings with rooftop equipment</li>
                    <li>&#8226; High foot traffic areas</li>
                    <li>&#8226; Restaurants (grease resistant)</li>
                    <li>&#8226; Complex roof shapes</li>
                    <li>&#8226; Budget projects</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Our Commercial Roofing Services</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">From new construction to maintenance and repairs, we provide complete commercial roofing services.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">New Roof Installation</h3>
              <p className="text-gray-600 text-sm">Complete installation of TPO, EPDM, metal, and modified bitumen systems for new construction and re-roofing projects. We work with your timeline and budget.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Roof Replacement</h3>
              <p className="text-gray-600 text-sm">Full tear-off and replacement of failing commercial roofs. We minimize business disruption with phased installation when needed.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Roof Repairs</h3>
              <p className="text-gray-600 text-sm">Repair of leaks, punctures, membrane damage, and flashing failures. Emergency repairs available for active leaks.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Roof Maintenance</h3>
              <p className="text-gray-600 text-sm">Scheduled inspection and maintenance programs to extend roof life and catch problems early. Customized plans for your building.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Roof Coatings</h3>
              <p className="text-gray-600 text-sm">Reflective and protective coatings to extend roof life, improve energy efficiency, and restore aging membranes.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold text-secondary mb-2">Emergency Services</h3>
              <p className="text-gray-600 text-sm">24/7 <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair in Jacksonville FL</Link>{' '}for storm damage and active leaks. Tarping, temporary repairs, and damage documentation for insurance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Commercial Roofs Fail Early */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Why Commercial Roofs Fail Early</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Most premature commercial roof failures we see trace back to one of a handful of preventable causes. Knowing them helps you evaluate a bid, not just the price on it.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-3">Improper Drainage</h3>
              <p className="text-gray-600">Flat and low-slope commercial roofs need true positive slope, not just a flat membrane. Florida Building Code requires roofs to drain within 48 hours of rainfall. Ponding water is the single biggest cause of premature membrane failure we see on commercial buildings.</p>
            </div>
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-3">Recovering Over a Failed Layer</h3>
              <p className="text-gray-600">Florida code limits roofs to a single recover layer; once that layer already exists, a full tear-off is required. Recovering over a roof that&apos;s already been recovered traps moisture between layers and hides the deck damage underneath.</p>
            </div>
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-3">Bad Seam Welding</h3>
              <p className="text-gray-600">TPO seams that aren&apos;t properly hot-air welded open within a few years of installation. Seam failure is the most common cause of leaks we find on commercial roofs that are otherwise still within their expected service life.</p>
            </div>
            <div className="bg-white shadow-sm border-t-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-3">Deferred Maintenance</h3>
              <p className="text-gray-600">A small puncture from rooftop equipment or foot traffic left unaddressed for a season becomes a full section replacement. Scheduled inspections catch these while they&apos;re still a $200 repair instead of a $20,000 one.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-4">Why Jacksonville Businesses Choose Us</h2>
              <p className="text-gray-600 mb-6">Commercial roofing requires different expertise than residential work. Here&apos;s what sets us apart:</p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary">Minimal Business Disruption</h3>
                    <p className="text-gray-600 text-sm">We work around your schedule, including nights and weekends. Phased installation keeps your business operational.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary">Commercial Experience</h3>
                    <p className="text-gray-600 text-sm">Our crews are trained specifically in commercial systems. We understand flat roof challenges and building code requirements.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary">Manufacturer Certified</h3>
                    <p className="text-gray-600 text-sm">We&apos;re certified installers for major commercial roofing manufacturers, qualifying your project for enhanced warranty coverage.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary">Proper Insurance &amp; Licensing</h3>
                    <p className="text-gray-600 text-sm">Fully licensed, bonded, and insured for commercial work. We provide certificates of insurance to your property manager.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-primary/10 border-l-4 border-primary p-8">
              <h3 className="text-xl font-bold text-secondary mb-4">Maintenance Programs</h3>
              <p className="text-gray-600 mb-4">Extend your roof&apos;s lifespan and prevent costly emergency repairs with our maintenance programs:</p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2"><span className="text-primary">&#10003;</span> Semi-annual inspections</li>
                <li className="flex items-center gap-2"><span className="text-primary">&#10003;</span> Debris removal and drain clearing</li>
                <li className="flex items-center gap-2"><span className="text-primary">&#10003;</span> Minor repairs included</li>
                <li className="flex items-center gap-2"><span className="text-primary">&#10003;</span> Detailed condition reports</li>
                <li className="flex items-center gap-2"><span className="text-primary">&#10003;</span> Priority emergency service</li>
                <li className="flex items-center gap-2"><span className="text-primary">&#10003;</span> Budget forecasting for replacements</li>
              </ul>
              <div className="mt-6">
                <a href="tel:+19046065313" className="btn-notch bg-primary text-secondary hover:bg-primary-light w-full text-center">Call to Discuss Your Building</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinancingBand heading="Commercial Roof Financing" covers="commercial roofing projects" applyId="cta-commercial-roofing-financing-apply" />

      {/* Industries */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-3">Industries We Serve</h2>
              <p className="text-gray-600 mb-8">We provide commercial roofing services to a wide range of businesses.</p>
              <div className="grid grid-cols-2 gap-4">
                {industries.map((industry) => (
                  <div key={industry} className="card p-4 text-center">
                    <span className="text-secondary font-medium">{industry}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
              <Image src="/images/commercial-flat-roof-coating-project-florida.webp" alt="Commercial flat roof coating project in Florida" title="Commercial flat roof coating in Florida" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Recent Commercial Projects */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Recent Commercial Projects</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Real commercial roof replacements completed by our crews across Jacksonville and Northeast Florida.</p>
          </div>
          <div className="card p-6 mb-8 max-w-3xl mx-auto text-center">
            <p className="text-gray-600"><strong>Featured project: Hotel Palms, Atlantic Beach.</strong>{' '}We replaced the roof on Hotel Palms, a retro-chic, refurbished 1947 motor court boutique hotel just three blocks from the ocean and adjacent to Beaches Town Center. See our work in <Link href="/roofing-atlantic-beach-fl" className="text-primary font-semibold hover:underline">Atlantic Beach</Link>.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
              <Image src="/images/commercial-roofing-crew-installing-underlayment-florida.webp" alt="Commercial roofing crew installing underlayment on a Florida property" title="Commercial roofing crew at work in Florida" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-video overflow-hidden border-b-8 border-primary">
              <Image src="/images/chimney-flashing-worker-commercial-roof-florida.webp" alt="Roofer performing chimney flashing work on a commercial roof in Florida" title="Commercial chimney flashing work in Florida" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <VideoFeature id="VDioDNEiR4I" page="/services/commercial-roofing" heading="Hotel Palms Roof Replacement" className="bg-white">
        <p>We replaced the shingle roof at Hotel Palms, a 1947 motor court hotel on Sherry Drive in <Link href="/roofing-atlantic-beach-fl" className="text-secondary font-semibold underline">Atlantic Beach</Link>. The crew worked one wing at a time so the courtyard and pool stayed open.</p>
        <p>Read <Link href="/blog/commercial-roof-replacement-hotel-palms-video" className="text-secondary font-semibold underline">the full project story</Link>.</p>
      </VideoFeature>

      <ServiceAreaLinks
        heading="Where We Roof Commercial Buildings"
        intro="We work on hotels, offices, retail centers, and multi-family buildings."
        cities={[{"href": "/roofing-atlantic-beach-fl", "label": "Commercial roofer in Atlantic Beach", "text": "Selva Marina, Mayport Road, and 32233."}, {"href": "/roofing-southside-jax-fl", "label": "Commercial roofer in Southside", "text": "Homes, condos, and offices near Town Center."}, {"href": "/roofing-jacksonville-beach-fl", "label": "Commercial roofer in Jacksonville Beach", "text": "Salt air and open wind in 32250."}]}
        siblings={[{"href": "/services/roof-waterproofing", "label": "flat roof coatings and waterproofing"}, {"href": "/services/metal-roofing", "label": "metal roofing"}, {"href": "/roof-financing-florida", "label": "financing on approved credit"}]}
      />

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Gimo&apos;s Roofing Answers</span>
            <h2 className="section-title mb-3">Commercial Roofing FAQ</h2>
          </div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      {/* Related Resources */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Commercial Roofing Resources</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Learn more about commercial roofing options, maintenance, and flat roof systems.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/blog/commercial-roofing-types-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Commercial Roofing Types Guide</h3>
              <p className="text-gray-600 text-sm">Compare TPO, EPDM, metal, and other commercial roofing systems for Florida businesses.</p>
            </Link>
            <Link href="/blog/flat-roof-options-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Flat Roof Options for Florida</h3>
              <p className="text-gray-600 text-sm">Complete guide to flat roofing systems and which works best for your commercial building.</p>
            </Link>
            <Link href="/blog/tpo-vs-epdm-roofing-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">TPO vs EPDM Roofing</h3>
              <p className="text-gray-600 text-sm">Detailed comparison of the two most popular commercial roofing membranes.</p>
            </Link>
            <Link href="/blog/roof-coating-options-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Roof Coating Options</h3>
              <p className="text-gray-600 text-sm">Extend your commercial roof&apos;s life with protective coatings and cool roof systems.</p>
            </Link>
            <Link href="/blog/roof-drainage-systems-florida" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Commercial Roof Drainage</h3>
              <p className="text-gray-600 text-sm">Proper drainage is critical for flat roofs. Learn about scuppers, drains, and gutters.</p>
            </Link>
            <Link href="/service-areas" className="card p-6 group">
              <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Service Areas</h3>
              <p className="text-gray-600 text-sm">We provide commercial roofing throughout Jacksonville and Northeast Florida.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title mb-3">Need Commercial Roofing?</h2>
          <p className="text-secondary/80 mb-6">Get a free estimate for your commercial roofing project today.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={estimateUrl} target="_blank" rel="noopener noreferrer" className="btn-notch bg-secondary text-white hover:bg-secondary-light">Get Your Free Estimate</a>
            <a href="tel:+19046065313" className="btn-notch bg-white text-secondary hover:bg-gray-100">Call {phone}</a>
          </div>
        </div>
      </section>
    </>
  )
}
