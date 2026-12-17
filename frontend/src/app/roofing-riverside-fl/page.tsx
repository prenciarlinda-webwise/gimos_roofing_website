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
  title: { absolute: "Roofing Riverside Jacksonville FL - Gimo's Roofing" },
  description: "Roofing contractors Riverside Jacksonville FL. Historic bungalow and craftsman home roofing specialists. Roof repair, replacement, and storm response. Call (904) 606-5313.",
  openGraph: {
    title: "Roofing Riverside Jacksonville FL - Gimo's Roofing",
    description: "Roofing contractors Riverside Jacksonville FL. Historic home specialists. Call (904) 606-5313.",
    url: "https://www.gimosroofing.com/roofing-riverside-fl",
  },
  alternates: { canonical: "https://www.gimosroofing.com/roofing-riverside-fl" },
}

const location = "Riverside"
const county = "Duval County"
const phone = "(904) 606-5313"
const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'

const nearbyAreas = [
  { name: "Jacksonville", href: "/roofing-jacksonville-fl" },
  { name: "San Marco", href: "/roofing-san-marco-fl" },
  { name: "Mandarin", href: "/roofing-mandarin-fl" },
  { name: "Orange Park", href: "/roofing-orange-park-fl" },
  { name: "Southside Jacksonville", href: "/roofing-southside-jax-fl" },
  { name: "Fernandina Beach", href: "/roofing-fernandina-beach-fl" }
]

const faqs = [
  { question: "How much does roof replacement cost in Riverside or Avondale?", answer: "A roof replacement in Riverside or Avondale typically runs $11,000 to $45,000, with most of the 1,600-2,400 sq ft craftsman bungalows along Post Street, Margaret Street, Oak Street, and Lomax Street landing between $14,000 and $22,000 for architectural shingle. The larger Tudor revivals and prairie-style homes around Memorial Park, the Cummer Museum stretch of Riverside Avenue, and the heart of Avondale near St. Vincent's run $22,000-$38,000 because of the steeper pitches, multiple dormers, and decorative gable details. Standing seam metal in a traditional matte finish  --  increasingly popular on Riverside bungalows  --  adds roughly 60-90% to a comparable shingle quote. We provide free written estimates and financing on approved credit, and we beat almost every quote we see in 32204 and 32205." },
  { question: "Do I need a Certificate of Appropriateness from the Riverside-Avondale historic district?", answer: "Yes, in most cases. The Riverside-Avondale Historic District covers roughly 1,100 acres  --  Florida's largest local historic district  --  and any roofing work visible from the public right-of-way needs a Certificate of Appropriateness from the Jacksonville Historic Preservation Commission (JHPC). In-kind replacement (same material, same color, same profile) usually gets fast-tracked at the staff level in a week or two. Anything that changes the look  --  switching from a standing seam metal to architectural shingle, or going from a dark to a light color  --  has to go to the full JHPC board, which meets monthly. We pull your COA application, attach the product spec sheets and color samples, and walk it through the process for you. We've handled dozens of submittals in 32204 and 32205 and know which materials sail through and which trigger objections." },
  { question: "What roofing materials work best for Riverside's craftsman bungalows?", answer: "For the 1910s-1930s craftsman bungalows that define Riverside, we recommend three options. First  --  and best for budget  --  is a heavy architectural shingle like GAF Camelot II or CertainTeed Presidential Shake; both replicate the dimensional shadow line of original wood shake and read correctly from the sidewalk. Second is matte-finish standing seam metal in dark bronze or charcoal, which is increasingly popular along King Street and the streets behind Five Points and which the JHPC routinely approves. Third is synthetic slate (DaVinci or Brava) for the Tudor revivals around Avondale that originally had real slate. We avoid plain 3-tab shingles entirely on Riverside bungalows  --  they look out of place and they're not what JHPC wants to see. We bring physical samples to the estimate so you can hold them against your existing roof." },
  { question: "How does Riverside's tree canopy affect my roof?", answer: "Riverside has the densest mature live oak canopy in Jacksonville  --  the streets around Memorial Park, the Park Street and King Street stretches, and the older blocks of Avondale are essentially under continuous tree cover  --  and that canopy is the single biggest threat to a roof in 32204 and 32205. We see four problems repeatedly: limbs dropping during summer thunderstorms (we get more storm calls from Riverside than anywhere else in Duval), packed valleys from decomposing oak leaves that flood the underlayment, heavy moss and algae growth on the shaded north slopes, and accelerated shingle wear from constant moisture. The fix is annual cleaning, zinc or copper strips along the ridge to inhibit algae, and aggressive tree limb pruning back from the roof line. We recommend a December or January inspection right after the oaks finish dropping leaves." },
  { question: "What original wood plank decking should I expect on a Riverside re-roof?", answer: "Almost every home in Riverside built before 1955 has original 1x6 or 1x8 tongue-and-groove pine plank decking rather than modern plywood, and that decking is one of the most important things to handle correctly during a re-roof. The good plank is often still structurally sound after 90+ years and we leave it alone. The problem boards are the ones near valleys, around chimneys, and under previously-leaking flashings, where decades of moisture have rotted the wood. Florida code requires us to replace any rotted decking we find, and on a typical Riverside bungalow we will swap out 4-12 boards for $35-65 each depending on access. Some roofers cover rotted decking with new plywood overlay. We do not do that because it traps moisture and shortens the life of everything above it." },
  { question: "What are the most common Certificate of Appropriateness violations for roofing in Riverside?", answer: "The three violations we see most often are wrong shingle profile (using a smooth flat-look shingle instead of a dimensional or shake-style product), wrong color (going lighter than the JHPC palette allows for the period of the home), and unauthorized material changes (switching from metal to shingle or vice versa without board approval). The JHPC in Jacksonville takes the Riverside-Avondale Historic District seriously, and a violation can result in a stop-work order, fines, and a requirement to tear off the non-compliant roof and start over. We have seen this happen to homeowners who hired out-of-area roofers unfamiliar with Riverside's rules. We pre-screen every material and color choice against the JHPC guidelines before we order anything." },
  { question: "Can I add solar panels to a Riverside historic home roof?", answer: "You can, but it requires JHPC approval and there are restrictions on placement. The Historic Preservation Commission generally allows solar panels on rear-facing roof slopes that are not visible from the primary street, but will deny panels on the front-facing slopes of contributing structures in the Riverside-Avondale district. The roof itself also needs to be in good condition before panels go on. If your Riverside bungalow along King Street, Park Street, or the blocks near Five Points needs a re-roof, that is the time to plan for solar because we can install the proper flashing boots and structural reinforcement during the tear-off rather than retrofitting later." }
]

const faqSchema = {
  "@context": "https://schema.org",
  "@id": "https://www.gimosroofing.com/roofing-riverside-fl#faq",
  "@type": "FAQPage",
  "mainEntityOfPage": "https://www.gimosroofing.com/roofing-riverside-fl",
  "publisher": { "@id": "https://www.gimosroofing.com/#organization" },
  "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@id": "https://www.gimosroofing.com/roofing-riverside-fl#breadcrumb",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.gimosroofing.com" },
    { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": "https://www.gimosroofing.com/service-areas" },
    { "@type": "ListItem", "position": 3, "name": "Riverside", "item": "https://www.gimosroofing.com/roofing-riverside-fl" }
  ]
}

const services = [
  { title: "Historic Roof Replacement", href: "/services/roof-replacement", text: "Complete tear-off with period-appropriate materials for craftsman bungalows, Tudor revivals, and prairie-style homes. Preservation-compliant.", image: "/images/roofing-contractor-at-work.webp", alt: "Crew roofing an older home with a front porch and gable" },
  { title: "Roof Repair in Riverside, FL", href: "/services/roof-repair", text: "Targeted repairs for leaks, storm damage, and aging materials on Riverside's older homes. We match existing materials for seamless results.", image: "/images/roof-repair-in-progress-jacksonville.webp", alt: "Roof sections meeting at a valley" },
  { title: "Emergency Roof Repair in Riverside, FL", href: "/services/emergency-roof-repair", text: "24/7 emergency response for hurricane and storm damage. Tarping, temporary repairs, and insurance claim assistance for Riverside homeowners.", image: "/images/emergency-roof-repair-jacksonville-fl.webp", alt: "Crew working on a large shingle roof" },
  { title: "Architectural Shingles", text: "Premium shingles in wood shake, slate, and traditional profiles that complement Riverside's historic architectural character.", image: "/images/roof-inspection-project-jacksonville-fl.webp", alt: "Close-up of brown architectural shingles and ridge caps" },
  { title: "Metal Roofing", href: "/services/metal-roofing", text: "Standing seam metal in traditional finishes for both historic homes and modern Riverside condos. 40-60 year lifespan.", image: "/images/metal-roof-installation-jacksonville-fl-3.webp", alt: "Brown metal roof panels and ridge cap" },
  { title: "Roof Inspections", href: "/services/roof-inspection", text: "Thorough evaluations for pre-purchase buyers, historic home maintenance, and storm damage assessment. Free inspections available.", image: "/images/aerial-roof-inspection-jacksonville-fl-4.webp", alt: "Aerial inspection view of a shingle roof" },
  { title: "Gutters", href: "/services/roof-gutter", text: "Seamless gutter installation, repair, and replacement sized for Riverside's heavy summer rain and the constant oak and pine debris that clogs older gutter runs.", image: "/images/completed-roof-project-jacksonville.webp", alt: "Roof edges on a two-story home with new shingles" },
  { title: "Roof Waterproofing", href: "/services/roof-waterproofing", text: "Roof coatings, flashing sealing, and membrane systems for the flat and low-slope roof sections found on renovated bungalows and Riverside condos.", image: "/images/flat-roof-replacement-residential-jacksonville-fl-2.webp", alt: "White low-slope roof on a single-story home" },
  { title: "Chimney Repair", href: "/services/chimney-repair", text: "Chimney repointing, crown repair, and cap replacement for Riverside's historic brick bungalows and Craftsman homes, where decades-old mortar joints are often the real source of a slow leak.", image: "/images/chimney-cap-flashing-jacksonville-fl.webp", alt: "Chimney with a new metal cap" },
]

export default function RiversidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageHero
        image="/images/roof-repair-project-3.webp"
        alt="Roofing crew replacing shingles on a large home"
        imageTitle="Roofing Riverside Jacksonville FL"
        imagePosition="object-[50%_40%]"
        eyebrow={<>Serving {location}{' '}& {county}</>}
        title="Roofing Riverside Jacksonville FL"
        formLocation="Riverside"
      >
        <p className="text-lg md:text-xl text-gray-600">Roofing for the historic homes of Riverside and Avondale</p>
      </PageHero>

      <ReviewRibbon />

      {/* Local intro + map */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <h2 className="section-title mb-4">Top-Rated Roofing in {location}, FL</h2>
              <p className="text-gray-700 text-lg mb-4">
                Historic home roofing specialists for Riverside, Avondale, and Five Points. Craftsman bungalow and period-home experts serving ZIP codes 32204 and 32205.
              </p>
              <p className="text-gray-600 mb-4">
                Gimo&apos;s Roofing is based in Jacksonville and serves homeowners throughout Riverside, Avondale, and Five Points. From <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair in Riverside, FL</Link>{' '}and full <Link href="/services/roof-replacement" className="text-primary hover:underline">roof replacement</Link>{' '}to <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair</Link>, <Link href="/services/metal-roofing" className="text-primary hover:underline">metal roofing</Link>, and <Link href="/services/roof-gutter" className="text-primary hover:underline">gutter installation</Link>, our crews are the same local team on every job, not subcontractors.
              </p>
              <p className="text-gray-600 mb-6">
                Proudly serving Riverside, Avondale, Five Points, and all of Jacksonville&apos;s historic neighborhoods. Call Gimo&apos;s Roofing at <a href={`tel:+1${phone.replace(/\D/g, '')}`} className="text-primary font-semibold hover:underline">{phone}</a>{' '}for a free estimate!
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
          <h2 className="section-title text-center">Our Roofing Services in {location}</h2>
          <ServiceCards services={services} />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title mb-5">Your {location}{' '}Roofing Experts</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              Riverside is one of Jacksonville&apos;s most treasured historic neighborhoods, established in 1868 and renowned for its stunning craftsman bungalows, prairie-style homes, and Tudor revival architecture. Stretching along the St. Johns River from Five Points through Avondale, this walkable urban district is home to Memorial Park, the Cummer Museum of Art, and the vibrant Riverside Arts Market. With homes spanning over a century of architectural styles, roofing in Riverside demands more than a standard approach.
            </p>
            <p>
              Properties in ZIP codes 32204 and 32205 include everything from meticulously preserved 1920s bungalows along Riverside Avenue to modern condominiums near Park and King streets. Each building type presents unique roofing challenges, which is why homeowners trust roofing contractors in Riverside Jacksonville FL who understand both historic preservation and modern building codes. Riverside and Avondale fall within Duval County Public Schools, and the neighborhood&apos;s walkability keeps many families here for multiple home generations.
            </p>
            <p>
              At Gimo&apos;s Roofing, we&apos;ve protected Riverside&apos;s architectural heritage with quality roofing for years. Whether you need <Link href="/services/roof-replacement" className="text-primary hover:underline">a full roof replacement</Link>{' '}on a craftsman bungalow, <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair in Riverside</Link>{' '}on a Tudor revival, or <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair in Riverside, FL</Link>{' '}after a summer thunderstorm, our team delivers results that honor your home&apos;s character.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title !text-white mb-4">Why Riverside&apos;s Historic Homes Need Expert Roofers</h2>
          <p className="text-gray-300 max-w-4xl mb-10">
            Roofing a historic home in Riverside isn&apos;t the same as roofing a newer subdivision house. The neighborhood&apos;s age, architectural diversity, and preservation requirements create challenges that only experienced contractors can navigate properly:
          </p>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-primary mb-2">Historic preservation codes</h3>
              <p className="text-gray-200">Many Riverside homes fall within historic overlay districts regulated by the Jacksonville Historic Preservation Commission. Roofing materials, colors, and profiles must comply with local guidelines to maintain the neighborhood&apos;s architectural integrity. We handle all permitting and approval requirements.</p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-primary mb-2">Steep roof pitches on bungalows</h3>
              <p className="text-gray-200">Riverside&apos;s craftsman bungalows and prairie-style homes frequently feature steep roof pitches of 8:12 or higher, along with complex rooflines with dormers, gables, and exposed rafter tails. These require specialized safety equipment and expert installation techniques to ensure proper water shedding and long-term performance.</p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-primary mb-2">Aging structures needing care</h3>
              <p className="text-gray-200">Homes built between 1900 and 1950 may have original wood decking, older framing, or outdated ventilation systems. A careless roofer can cause structural damage to irreplaceable components. We inspect the underlying structure before every project and make careful repairs as needed.</p>
            </div>
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-primary mb-2">Period-appropriate materials</h3>
              <p className="text-gray-200">A standard 3-tab shingle looks out of place on a 1925 Tudor revival. We source architectural shingles that replicate wood shake, slate-profile synthetics, standing seam metal in traditional finishes, and other materials that match the home&apos;s era while providing modern weather resistance.</p>
            </div>
          </div>
          <p className="text-gray-300 mt-10">
            Learn more about <Link href="/blog/best-roofing-materials-florida" className="text-primary underline">the best roofing materials for Florida</Link>{' '}and how to choose <Link href="/blog/how-to-choose-roofing-contractor-jacksonville" className="text-primary underline">the right roofing contractor in Jacksonville</Link>.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title mb-4">Common Roofing Challenges in Riverside</h2>
          <p className="text-gray-600 max-w-4xl mb-8">
            After years of working on Riverside&apos;s distinctive homes, we encounter the same challenges repeatedly. Understanding these issues helps homeowners plan ahead and protect their investment:
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-gray-50 border-t-4 border-primary p-6">
              <h3 className="text-lg font-bold text-secondary mb-2">Steep-Pitch Craftsman Roofs</h3>
              <p className="text-gray-600 text-sm">Riverside&apos;s bungalows feature steep, complex rooflines with multiple dormers, exposed rafter tails, and decorative gable details. These require careful flashing work, specialized nail patterns, and experienced crews comfortable working at steep angles.</p>
            </div>
            <div className="bg-gray-50 border-t-4 border-primary p-6">
              <h3 className="text-lg font-bold text-secondary mb-2">Century-Old Structures</h3>
              <p className="text-gray-600 text-sm">Many Riverside homes have original wood plank decking rather than modern plywood sheathing. Re-roofing requires careful assessment of the deck condition and, when needed, selective repairs that preserve the original structure without unnecessary replacement.</p>
            </div>
            <div className="bg-gray-50 border-t-4 border-primary p-6">
              <h3 className="text-lg font-bold text-secondary mb-2">Tree Canopy Damage</h3>
              <p className="text-gray-600 text-sm">Riverside&apos;s mature live oaks and hardwood canopy provide beautiful shade but drop branches, leaves, and moss onto roofs. This debris traps moisture, promotes algae growth, and can cause puncture damage during storms. Regular maintenance is essential.</p>
            </div>
            <div className="bg-gray-50 border-t-4 border-primary p-6">
              <h3 className="text-lg font-bold text-secondary mb-2">Flat Roof Sections</h3>
              <p className="text-gray-600 text-sm">Mixed-era buildings, renovated bungalows with additions, and modern condos in the Riverside area often have flat or low-slope roof sections alongside traditional pitched roofs. These require different waterproofing systems and drainage planning.</p>
            </div>
          </div>
        </div>
      </section>

      <FinancingBand heading="Roof Financing in Riverside" covers="roof replacement, roof repair, and siding projects" applyId="cta-riverside-financing-apply" />

      <AreaProjectPhotos area="riverside" exclude={["/images/roof-repair-project-3.webp"]} />

      {/* Customer Review */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="section-title mb-6 text-center">What Our Customers Say</h2>
          <div className="bg-gray-50 border-l-4 border-primary p-8">
            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <blockquote className="text-gray-700 text-lg italic mb-4">
              &ldquo;Had my 1940s bungalow re-roofed by Gimo&apos;s and they did an amazing job matching the character of the home. Crew was respectful of the property and neighbors. The roof looks perfect!&rdquo;
            </blockquote>
            <p className="font-semibold text-secondary">- Amanda Torres</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="section-title mb-8 text-center">Frequently Asked Questions</h2>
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
            ZIP codes 32204 and 32205 cover Riverside, Avondale, Five Points, and Murray Hill. 32204 includes the eastern half of Riverside closest to downtown and the St. Johns River; 32205 covers Avondale and the Park Street commercial corridor. The housing stock is dominated by craftsman bungalows, Tudor revivals, and prairie-style homes from 1900-1940, almost all of which fall within the Riverside-Avondale Historic District. JHPC Certificate of Appropriateness is required for visible roof changes, and original tongue-and-groove plank decking is the norm rather than the exception on homes in both ZIPs.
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
          <p className="text-gray-300 mb-6">Contact us today for expert historic home roofing services in {location}.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={estimateUrl} target="_blank" rel="noopener noreferrer" className="btn-notch bg-primary text-secondary hover:bg-primary-light">Get Your Free Estimate</a>
            <a href={`tel:+1${phone.replace(/\D/g, '')}`} className="btn-notch bg-white text-secondary hover:bg-gray-100">Call {phone}</a>
          </div>
        </div>
      </section>
    </>
  )
}
