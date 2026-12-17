import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FAQ from '@/components/FAQ'
import AreaProjectPhotos from '@/components/AreaProjectPhotos'
import PageHero from '@/components/PageHero'
import ReviewRibbon from '@/components/ReviewRibbon'
import ServiceCards from '@/components/ServiceCards'
import FinancingBand from '@/components/FinancingBand'

export const metadata: Metadata = {
  title: { absolute: "Roofing Jacksonville Beach FL - Gimo's Roofing" },
  description: "Roofing in Jacksonville Beach FL from Gimo's Roofing. Salt-resistant coastal roof repair, replacement, and 24/7 storm response for beach homes. Call (904) 606-5313.",
  openGraph: {
    title: "Roofing Jacksonville Beach FL - Gimo's Roofing",
    description: "Coastal roofing in Jacksonville Beach FL. Salt-resistant materials and hurricane-rated installation. Call (904) 606-5313.",
    url: "https://www.gimosroofing.com/roofing-jacksonville-beach-fl",
  },
  alternates: { canonical: "https://www.gimosroofing.com/roofing-jacksonville-beach-fl" },
}

const location = "Jacksonville Beach"
const county = "Duval County"
const phone = "(904) 606-5313"
const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'

const nearbyAreas = [
  { name: "Neptune Beach", href: "/roofing-neptune-beach-fl" },
  { name: "Atlantic Beach", href: "/roofing-atlantic-beach-fl" },
  { name: "Ponte Vedra Beach", href: "/roofing-ponte-vedra-beach-fl" },
  { name: "Jacksonville", href: "/roofing-jacksonville-fl" },
  { name: "St. Augustine", href: "/roofing-st-augustine-fl" },
  { name: "Nocatee", href: "/roofing-nocatee-fl" },
  { name: "San Marco", href: "/roofing-san-marco-fl" },
  { name: "Fernandina Beach", href: "/roofing-fernandina-beach-fl" }
]

const faqs = [
  { question: "How much does roof replacement cost in Jacksonville Beach FL?", answer: "Roof replacement in Jacksonville Beach typically runs $9,500 to $32,000 for the salt-exposed homes east of Penman Road, with most 1,800-2,400 sq ft beach houses falling between $12,000 and $19,000 for impact-rated architectural shingles. Oceanfront properties on 1st Street North or 1st Street South often need aluminum standing seam, which pushes the range to $24,000-$38,000. We provide free quotes and financing on approved credit." },
  { question: "What's the best roofing material for an oceanfront home on 1st Street?", answer: "For oceanfront homes within a mile of the Atlantic (including 1st Street, 2nd Avenue North, and South Beach Parkway), aluminum standing seam is the gold standard. Aluminum doesn't rust like galvanized steel and holds up to direct salt spray for 40-60 years. The next best option is impact-rated architectural shingles (Class 4) with stainless steel fasteners. We strongly advise against any galvanized steel product within a mile of the dunes." },
  { question: "How long do shingle roofs actually last in Jacksonville Beach?", answer: "In ZIP code 32250, salt air and UV exposure shave years off any shingle roof. Standard 3-tab shingles often fail at 12 to 15 years here, compared to 18 to 22 for inland Duval homes. Architectural shingles run 18-22 years on the beach side, and 22-25 years for homes west of 3rd Street. Metal roofing remains the longest-lasting option at 40-60 years even directly on the coast." },
  { question: "Do you handle hurricane damage and tarping in Jax Beach?", answer: "Yes. We run 24/7 emergency response throughout Jacksonville Beach during and after every named storm. Our crews are typically on-site within hours for tarping, board-up, and damage documentation. Every Jax Beach roof must meet the Florida Building Code 130+ mph wind requirement, and we document all repairs to that standard so your insurance claim doesn't get denied for code non-compliance. Call (904) 606-5313 day or night." },
  { question: "How does salt air specifically damage my Jacksonville Beach roof?", answer: "Salt air attacks roofs in three ways: it corrodes metal flashing and fasteners (causing leaks at penetrations), it accelerates shingle granule loss on the windward side facing the ocean, and it feeds algae growth in the persistent humidity. Homes in 32250 east of 3rd Street and the older neighborhoods in 32240 see this most aggressively. We recommend annual washdowns and a professional inspection every spring before hurricane season." },
  { question: "Will a new roof lower my insurance in Jacksonville Beach?", answer: "Yes, often dramatically. Coastal Florida insurers offer wind mitigation credits of 15-45% for newer roofs with impact-rated shingles, properly nailed sheathing, secondary water barriers, and hip roof shapes. Most Jax Beach homes built before 2002 are paying inflated premiums on roofs that don't qualify for any credits. We provide a wind mitigation inspection report with every replacement so you can pass it to your insurance carrier the same week." },
  { question: "How often should I inspect my roof in a beach environment?", answer: "Twice a year minimum for any home east of A1A, once in early spring before storm season, and once in November after the last named storm. Salt damage and storm wear show up gradually, and what looks fine from the ground is often hiding corroded flashing or lifted shingles up close. We offer free annual inspections for past customers and reduced-rate inspections for new clients in 32250 and 32240." },
  { question: "Can you work with the Neptune Beach and Atlantic Beach HOAs?", answer: "Yes. Many of our Jax Beach customers have homes that fall within HOAs in neighboring Neptune Beach and Atlantic Beach, and the architectural review boards each have their own approved materials lists. We carry samples of every commonly-approved shingle color and metal finish for these communities, and we handle the HOA submittal paperwork as part of every project. We've completed roofs for homes in Sandcastle, Beachwalker, and the older Beach Avenue district." }
]

const faqSchema = {
  "@context": "https://schema.org",
  "@id": "https://www.gimosroofing.com/roofing-jacksonville-beach-fl#faq",
  "@type": "FAQPage",
  "mainEntityOfPage": "https://www.gimosroofing.com/roofing-jacksonville-beach-fl",
  "publisher": { "@id": "https://www.gimosroofing.com/#organization" },
  "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@id": "https://www.gimosroofing.com/roofing-jacksonville-beach-fl#breadcrumb",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.gimosroofing.com" },
    { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": "https://www.gimosroofing.com/service-areas" },
    { "@type": "ListItem", "position": 3, "name": "Jacksonville Beach", "item": "https://www.gimosroofing.com/roofing-jacksonville-beach-fl" }
  ]
}

const services = [
  { title: "Beach Roof Replacement", href: "/services/roof-replacement", text: "Complete tear-off with coastal-grade materials rated for salt exposure and 130+ mph winds. Starting at $8,500.", image: "/images/residential-shingle-reroof-dumpster-jacksonville-fl.webp", alt: "New gray shingle roof with cleanup under way" },
  { title: "Emergency Roof Repair in Jacksonville Beach, FL", href: "/services/emergency-roof-repair", text: "24/7 emergency response for hurricane and tropical storm damage. Tarping, repairs, and insurance claim assistance.", image: "/images/emergency-roof-repair-jacksonville-fl.webp", alt: "Crew working on a large shingle roof" },
  { title: "Roof Repair in Jacksonville Beach, FL", href: "/services/roof-repair", text: "Fix salt-corroded flashing, wind-lifted shingles, leaks, and UV damage with materials built for beach conditions.", image: "/images/roof-repair-in-progress-jacksonville.webp", alt: "Roof sections meeting at a valley" },
  { title: "Metal Roofing", href: "/services/metal-roofing", text: "Aluminum standing seam for maximum salt resistance. 40-60 year lifespan, ideal for oceanfront properties.", image: "/images/metal-roof-installation-jacksonville-fl-3.webp", alt: "Brown metal roof panels and ridge cap" },
  { title: "Tile Roofing", text: "Concrete and clay tile for classic Florida coastal style. Superior wind and UV resistance, 30-50+ year lifespan.", image: "/images/tile-roof-installation-jacksonville-fl.webp", alt: "Tile roof on a large Florida home" },
  { title: "Roof Inspections", href: "/services/roof-inspection", text: "Annual coastal property inspections. We check for salt corrosion, wind damage, and UV deterioration before they become costly problems.", image: "/images/aerial-roof-inspection-jacksonville-fl-4.webp", alt: "Aerial inspection view of a shingle roof" },
  { title: "Gutters", href: "/services/roof-gutter", text: "Seamless aluminum gutter installation, repair, and replacement engineered for Jax Beach storms. We clear sand and salt buildup and route heavy rain away from your foundation.", image: "/images/completed-roof-project-jacksonville.webp", alt: "Roof edges on a two-story home with new shingles" },
  { title: "Roof Waterproofing", href: "/services/roof-waterproofing", text: "Roof coatings and leak sealing for flat and low-slope beach homes. We seal flashing and penetrations against wind-driven coastal rain so salt-laden moisture never reaches the deck.", image: "/images/flat-roof-replacement-residential-jacksonville-fl-2.webp", alt: "White low-slope roof on a single-story home" },
  { title: "Chimney Repair", href: "/services/chimney-repair", text: "Chimney cap replacement and flashing repair built for salt air. Galvanized caps corrode fast a block from the ocean, so we recommend stainless steel or copper caps that hold up on Jacksonville Beach roofs.", image: "/images/chimney-cap-flashing-jacksonville-fl.webp", alt: "Chimney with a new metal cap" },
]

export default function JacksonvilleBeachPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageHero
        image="/images/aerial-roof-inspection-jacksonville-fl-6.webp"
        alt="New shingle roofs on neighboring homes near the water"
        imageTitle="Roofing Jacksonville Beach FL"
        imagePosition="object-[50%_55%]"
        eyebrow={<>Serving {location}{' '}& The Beaches</>}
        title="Roofing Jacksonville Beach FL"
        formLocation="Jacksonville Beach"
      >
        <p className="text-lg md:text-xl text-gray-600">Coastal roofing built for Jax Beach homes</p>
      </PageHero>

      <ReviewRibbon />

      {/* Local intro + map */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <h2 className="section-title mb-4">Top-Rated Roofing in Jacksonville Beach, FL</h2>
              <p className="text-gray-700 text-lg mb-4">
                Coastal roofing specialists for Jax Beach homes. Salt-resistant materials, 130+ mph wind-rated installation, and 24/7 storm response protecting properties in ZIP codes 32250 and 32240.
              </p>
              <p className="text-gray-600 mb-4">
                Gimo&apos;s Roofing serves homeowners and businesses across Jacksonville Beach and the surrounding coastal communities. From <Link href="/services/roof-replacement" className="text-primary hover:underline">roof replacement</Link>{' '}and <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair in Jacksonville Beach</Link>{' '}to <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair</Link>, <Link href="/services/metal-roofing" className="text-primary hover:underline">metal roofing</Link>, and <Link href="/services/roof-gutter" className="text-primary hover:underline">gutter installation</Link>, our crews are the same local team on every job, not subcontractors.
              </p>
              <p className="text-gray-600 mb-6">
                Proudly serving Jacksonville Beach and all of Northeast Florida&apos;s coastal communities. Call Gimo&apos;s Roofing at <a href={`tel:+1${phone.replace(/\D/g, '')}`} className="text-primary font-semibold hover:underline">{phone}</a>{' '}for a free estimate!
              </p>
              <dl className="flex flex-wrap gap-x-10 gap-y-4 border-l-4 border-primary pl-6">
                <div className="flex flex-col-reverse"><dt className="text-sm text-gray-600">Roofs</dt><dd className="text-3xl font-bold text-secondary">500+</dd></div>
                <div className="flex flex-col-reverse"><dt className="text-sm text-gray-600">Years</dt><dd className="text-3xl font-bold text-secondary">25</dd></div>
                <div className="flex flex-col-reverse"><dt className="text-sm text-gray-600">Star Rating</dt><dd className="text-3xl font-bold text-secondary">5.0</dd></div>
              </dl>
            </div>
            <div className="overflow-hidden border-b-8 border-primary">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3442.71590544476!2d-81.65529292427262!3d30.359022903597385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e44b1e311da61b%3A0xe141a9eec11ad009!2sGimo&#39;s%20Roofing!5e0!3m2!1sen!2s!4v1771230427854!5m2!1sen!2s" width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Gimo's Roofing Location"></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-center">Our Coastal Roofing Services</h2>
          <ServiceCards services={services} />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title mb-5">Your {location}{' '}Coastal Roofing Experts</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              Jacksonville Beach stretches along Northeast Florida&apos;s Atlantic coastline, from the Neptune Beach border at 1st Street south through the bustling Beaches Town Center and down to the quieter South Beach neighborhoods. Living steps from the ocean is the dream, but it comes with a harsh reality for your roof: relentless salt spray, intense UV reflected off sand and water, constant ocean wind, and direct hurricane exposure.
            </p>
            <p>
              Most Jax Beach homes sit within 1-3 miles of the Atlantic Ocean, meaning every roof in ZIP codes 32250 and 32240 faces accelerated deterioration compared to inland Jacksonville properties. Standard roofing materials that last 25 years in Mandarin may only last 15-18 years on a beachside home along 3rd Street.
            </p>
            <p>
              As a trusted roofing company Jacksonville Beach FL homeowners rely on, Gimo&apos;s Roofing has completed hundreds of coastal projects throughout {location}. As a roofing contractor Jacksonville Beach FL families recommend, we understand which materials hold up in the salt-air environment and which fail prematurely. Whether you need residential roofing Jacksonville Beach FL or roofing replacement Jacksonville Beach FL, our team is ready. Whether you need <Link href="/services/roof-replacement" className="text-primary hover:underline">a complete roof replacement</Link>{' '}or <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair in Jacksonville Beach</Link>, our team delivers solutions built to withstand beach conditions. <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">Emergency roof repair in Jacksonville Beach, FL</Link>{' '}is available 24/7 throughout the Beaches.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title !text-white mb-4">Why Jacksonville Beach Roofs Need Coastal-Grade Materials</h2>
          <p className="text-gray-300 max-w-4xl mb-10">
            The combination of salt air, high humidity (averaging 74% year-round), intense UV exposure, and hurricane-force winds creates a roofing environment that&apos;s fundamentally different from inland areas. Here&apos;s what happens to standard materials near the ocean:
          </p>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-primary mb-2">Salt corrosion</h3>
              <p className="text-gray-200">Airborne salt crystals attack metal fasteners, flashing, drip edges, and roof vents. Standard galvanized nails can start corroding within 5-7 years near the beach. We use stainless steel or hot-dipped galvanized fasteners rated for coastal environments.</p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-primary mb-2">UV degradation</h3>
              <p className="text-gray-200">Sunlight reflected off the ocean and white sand effectively doubles UV exposure on beach roofs. This accelerates shingle granule loss, underlayment breakdown, and sealant failure. We install UV-resistant materials designed for high-exposure environments.</p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-primary mb-2">Wind uplift</h3>
              <p className="text-gray-200">Florida Building Code requires roofs in {location}{' '}to withstand wind speeds of 130+ mph. Coastal homes face stronger sustained winds and more intense gusts than properties even 5 miles inland. Proper nail patterns and adhesion are critical.</p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-primary mb-2">Moisture and algae</h3>
              <p className="text-gray-200">High humidity promotes algae, mold, and mildew growth on north-facing roof slopes. We use algae-resistant shingles and recommend proper ventilation to combat this.</p>
            </div>
          </div>
          <p className="text-gray-300 mt-10">
            Learn more about <Link href="/blog/best-roofing-materials-florida" className="text-primary underline">the best roofing materials for Florida</Link>{' '}and how to recognize <Link href="/blog/hurricane-roof-damage-signs-florida" className="text-primary underline">hurricane damage on your roof</Link>.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title mb-4">Common Roofing Problems in Jacksonville Beach</h2>
          <p className="text-gray-600 max-w-4xl mb-8">
            After years of serving Jax Beach homeowners, we see the same coastal roofing issues repeatedly. Catching these early saves thousands in repairs:
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-gray-50 border-t-4 border-primary p-6">
              <h3 className="text-lg font-bold text-secondary mb-2">Corroded Flashing</h3>
              <p className="text-gray-600 text-sm">Metal flashing around vents, chimneys, and roof edges corrodes faster in salt air. We replace with aluminum or stainless steel flashing designed for coastal exposure.</p>
            </div>
            <div className="bg-gray-50 border-t-4 border-primary p-6">
              <h3 className="text-lg font-bold text-secondary mb-2">Wind-Lifted Shingles</h3>
              <p className="text-gray-600 text-sm">Ocean winds peel back shingle edges, breaking the seal strip and allowing water intrusion. Even moderate tropical storms can lift improperly installed shingles.</p>
            </div>
            <div className="bg-gray-50 border-t-4 border-primary p-6">
              <h3 className="text-lg font-bold text-secondary mb-2">Premature Granule Loss</h3>
              <p className="text-gray-600 text-sm">UV and wind-driven sand strip protective granules from shingles years ahead of schedule. Bare spots leave shingles vulnerable to UV damage and leaks.</p>
            </div>
            <div className="bg-gray-50 border-t-4 border-primary p-6">
              <h3 className="text-lg font-bold text-secondary mb-2">Algae & Mold Streaks</h3>
              <p className="text-gray-600 text-sm">Black streaks on north-facing slopes are Gloeocapsa magma algae, fueled by humidity. Beyond appearance, algae degrades shingles and reduces roof life.</p>
            </div>
          </div>
        </div>
      </section>

      <FinancingBand heading="Roof Financing in Jacksonville Beach" covers="roof replacement, roof repair, and siding projects" applyId="cta-jacksonville-beach-financing-apply" />

      <AreaProjectPhotos area="jacksonville-beach" exclude={["/images/aerial-roof-inspection-jacksonville-fl-6.webp"]} />

      {/* Reviews CTA */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-gray-50 border-l-4 border-primary p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <h2 className="section-title mb-3">5-Star Rated by Jacksonville Beach Homeowners</h2>
            <p className="text-gray-600 mb-6">From oceanfront homes on 1st Street to the older bungalows along South Beach Parkway, our crew has earned 5-star reviews across the Jacksonville Beach community. The Beaches fall within Duval County Public Schools, a draw for the year-round families who make up much of Jacksonville Beach's population.</p>
            <a href="https://maps.app.goo.gl/hC3XuE5pKA2ypPAQA" target="_blank" rel="noopener noreferrer" className="btn-notch bg-primary text-secondary hover:bg-primary-light">Read Our Reviews</a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Gimo&apos;s Roofing Answers</span>
            <h2 className="section-title">Jacksonville Beach Roofing FAQ</h2>
          </div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      {/* Nearby Areas & ZIP Coverage (merged — was two separate "where we serve" sections saying the same thing) */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title mb-6 text-center">Nearby Service Areas</h2>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {nearbyAreas.map((area) => (
              <Link key={area.href} href={area.href} className="px-4 py-2 bg-white rounded-full shadow-sm text-gray-600 hover:text-primary hover:shadow-md transition-all">
                {area.name}
              </Link>
            ))}
          </div>
          <p className="text-gray-600 max-w-3xl mx-auto">
            ZIP codes <a href="https://www.unitedstateszipcodes.org/32250/" target="_blank" rel="noopener" className="text-primary hover:underline">32250</a>{' '}and <a href="https://www.unitedstateszipcodes.org/32240/" target="_blank" rel="noopener" className="text-primary hover:underline">32240</a>{' '}cover all of <a href="https://en.wikipedia.org/wiki/Jacksonville_Beach,_Florida" target="_blank" rel="noopener" className="text-primary hover:underline">Jacksonville Beach</a>, from the oceanfront homes along 1st Street to the residential streets west of Penman Road. 32250 contains the bulk of the city, including South Beach Parkway, the <a href="https://en.wikipedia.org/wiki/Beaches_Town_Center" target="_blank" rel="noopener" className="text-primary hover:underline">Beaches Town Center</a>{' '}area, and the residential streets between 3rd Street and Penman, while 32240 is the smaller P.O. box ZIP. Roofs in both ZIPs face the same brutal salt air, hurricane wind, and reflected UV that defines coastal Florida roofing. Architectural shingle with stainless hardware and aluminum standing seam metal are the two materials we install most often here, both engineered to meet the <a href="https://www.floridabuilding.org/" target="_blank" rel="noopener" className="text-primary hover:underline">Florida Building Code</a>{' '}wind requirements for coastal Duval County.
          </p>
        </div>
      </section>

      {/* CTA — real Gimo's job-site footage as a desktop background; mobile keeps the poster frame as a static image, same pattern as the homepage hero */}
      <section className="relative overflow-hidden bg-secondary py-16">
        <div className="absolute inset-0">
          <Image src="/images/in-progress-reroof-jacksonville-fl-bg-poster.webp" alt="Gimo's Roofing crew reroofing a Jacksonville FL home" fill className="object-cover" />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/images/in-progress-reroof-jacksonville-fl-bg-poster.webp"
            className="absolute inset-0 w-full h-full object-cover hidden lg:block"
          >
            <source src="/images/roofer-installing-shingles-jacksonville-fl-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-secondary/75" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready for a Free Estimate?</h2>
          <p className="text-gray-300 mb-6">Contact us today for expert coastal roofing services in {location}.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={estimateUrl} target="_blank" rel="noopener noreferrer" className="btn-notch bg-primary text-secondary hover:bg-primary-light">Get Your Free Estimate</a>
            <a href={`tel:+1${phone.replace(/\D/g, '')}`} className="btn-notch bg-white text-secondary hover:bg-gray-100">Call {phone}</a>
          </div>
        </div>
      </section>
    </>
  )
}
