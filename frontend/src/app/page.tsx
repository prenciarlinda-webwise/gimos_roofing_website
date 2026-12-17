import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FAQ from '@/components/FAQ'
import PageHero from '@/components/PageHero'
import ReviewRibbon from '@/components/ReviewRibbon'
import FinancingBand from '@/components/FinancingBand'
import LiteYouTube from '@/components/LiteYouTube'
import AnswerTable from '@/components/AnswerTable'
import VideoFeature from '@/components/VideoFeature'
import ProjectsMapLoader from '@/components/ProjectsMapLoader'
import TrustindexWidget from '@/components/TrustindexWidget'

export const metadata: Metadata = {
  title: { absolute: "Roofing Contractor in Jacksonville FL - Gimo's Roofing" },
  description: "Licensed 5-star roofing contractor in Jacksonville FL. Roof replacement, roof repair, and storm inspections since 2001. Call (904) 606-5313 today.",
  openGraph: {
    title: "Roofing Contractor in Jacksonville FL - Gimo's Roofing",
    description: "Licensed 5-star roofing contractor in Jacksonville FL. Roof replacement, roof repair, and storm inspections since 2001. Call (904) 606-5313 today.",
    url: "https://www.gimosroofing.com/",
    images: [
      {
        url: "https://www.gimosroofing.com/images/gimos-roofing-jacksonville.webp",
        width: 1200,
        height: 630,
        alt: "Gimo's Roofing in Jacksonville FL",
      },
    ],
  },
  alternates: {
    canonical: "https://www.gimosroofing.com/",
  },
}

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'
const financingUrl = 'https://application.enerbank.com/#/link?spnum=8007747598&cid=118584&promo=DEL2625&loamt='

const roofingServices = [
  { title: 'Roof Replacement', description: 'Complete roof replacement with premium materials. Starting at $7,900 with financing available on approved credit.', href: '/services/roof-replacement', image: '/images/gimos-roofing-completed-project.webp', alt: 'Roof Replacement in Jacksonville FL', imgTitle: 'Roof Replacement in Jacksonville FL' },
  { title: 'Roof Repair', description: 'Repairs for leaks, flashing, and worn or wind-lifted shingles. Starting at $500.', href: '/services/roof-repair', image: '/images/roof-repair-in-progress-jacksonville.webp', alt: 'Roof Repair in Jacksonville FL', imgTitle: 'Roof Repair in Jacksonville FL' },
  { title: 'Emergency Roof Repair', description: '24/7 tarping and leak control after storms, with photos for your insurance claim.', href: '/services/emergency-roof-repair', image: '/images/storm-damage-roof-repair.webp', alt: 'Emergency roof repair in Jacksonville FL', imgTitle: 'Emergency Roof Repair in Jacksonville FL' },
  { title: 'New Construction Roofing', description: 'Expert roofing for new home builds. We partner with builders and homeowners.', href: '/services/new-construction-roofing', image: '/images/new-roof-installation-blue-house-florida.webp', alt: 'New Construction Roofing in Jacksonville FL', imgTitle: 'New Construction Roofing in Jacksonville FL' },
  { title: 'Commercial Roofing', description: 'Professional commercial roofing services for businesses in Jacksonville.', href: '/services/commercial-roofing', image: '/images/commercial-roofing-services.webp', alt: 'Commercial Roofing in Jacksonville FL', imgTitle: 'Commercial Roofing in Jacksonville FL' },
  { title: 'Metal Roofing', description: 'Standing seam and metal roofing built for Florida. Wind resistance to 140+ mph and a 40-70 year lifespan.', href: '/services/metal-roofing', image: '/images/metal-roof-installation-jacksonville-fl-3.webp', alt: 'Metal Roofing in Jacksonville FL', imgTitle: 'Metal Roofing in Jacksonville FL' },
  { title: 'Gutters', description: 'Seamless gutter installation, repair, and replacement to protect your roof and foundation from heavy rain.', href: '/services/roof-gutter', image: '/images/completed-roof-project-jacksonville.webp', alt: 'Gutter installation and repair in Jacksonville FL', imgTitle: 'Gutter Installation and Repair in Jacksonville FL' },
  { title: 'Roof Waterproofing', description: 'Roof coatings and waterproofing that seal leaks and extend the life of flat and low-slope roofs.', href: '/services/roof-waterproofing', image: '/images/flat-roof-replacement-residential-jacksonville-fl-2.webp', alt: 'Roof waterproofing in Jacksonville FL', imgTitle: 'Roof Waterproofing in Jacksonville FL' },
  { title: 'Roof Inspection', description: 'Free inspection with photos, so you can see what we see before you decide.', href: '/services/roof-inspection', image: '/images/roof-inspection-project-jacksonville-fl.webp', alt: 'Roof inspection in Jacksonville FL', imgTitle: 'Roof Inspection in Jacksonville FL' }
]

const projectSteps = [
  { title: 'Free Estimate', text: 'We look at your roof and talk through what it needs.' },
  { title: 'Written Proposal', text: 'You get the scope, materials, and price in writing.' },
  { title: 'Payment and Financing', text: 'Pay directly, or apply for financing on approved credit.', href: '/roof-financing-florida' },
  { title: 'Installation', text: 'Our crew does the work and cleans up the jobsite.' },
]

const whyChooseUs = [
  { title: 'Licensed & Insured', description: 'Fully licensed contractor with comprehensive insurance.' },
  { title: 'Free Estimates', description: 'No-obligation estimates with transparent pricing.' },
  { title: 'Financing Available', description: 'Financing available on approved credit.' },
  { title: 'Warranty Protection', description: 'Industry-leading warranties on materials and labor.' },
  { title: 'Local Expertise', description: 'Jacksonville climate and building code experts.' },
  { title: 'Quality Materials', description: 'Premium materials from GAF and Owens Corning.' }
]

const faqs = [
  { question: 'How much does a new roof cost in Jacksonville FL?', answer: "Gimo's Roofing replaces roofs starting at $7,900, and most Jacksonville homes fall between $7,900 and $25,000 or more. Roof size, pitch, decking condition, and material set the final price. Estimates are free and financing is available on approved credit." },
  { question: 'Who is a licensed roofing contractor in Jacksonville FL?', answer: "Gimo's Roofing holds Florida roofing license CCC1332453, is CertainTeed Certified, and has worked in Jacksonville since 2001. You can check any roofer's license at myfloridalicense.com. Ask for proof of liability and workers comp insurance before you sign." },
  { question: 'Do I need a permit to replace my roof in Jacksonville?', answer: "Yes. A roof replacement in Jacksonville needs a permit from the City of Jacksonville, which covers most of Duval County. The beach cities issue their own permits. Gimo's Roofing applies for the permit and meets the inspector as part of the job." },
  { question: 'Can my roof be repaired instead of replaced?', answer: "Often, yes. If the leak is in one area and the shingles still have life left, a repair starting at $500 usually makes more sense. Widespread wear, soft decking, or repeated leaks point to replacement. We show you photos and give you both prices when both are options." },
  { question: 'How long does a roof replacement take?', answer: 'Most homes take 1 to 3 days. Larger roofs, tile, and metal can take longer, and rain can move the schedule.' },
  { question: 'What roofing materials do you install?', answer: 'We install asphalt shingles, metal, tile, and flat roof systems such as TPO for homes and commercial buildings.' },
  { question: 'Do you provide warranties on your work?', answer: 'Yes. Materials carry the manufacturer warranty, and our own workmanship warranty covers the installation.' }
]

const serviceAreasWithUrls = [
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

const serviceAreasByCounty = serviceAreasWithUrls.reduce<Record<string, typeof serviceAreasWithUrls>>((acc, area) => {
  (acc[area.county] = acc[area.county] || []).push(area)
  return acc
}, {})


const ORG_ID = "https://www.gimosroofing.com/#business"

const pageSchema = {
  "@type": "WebPage",
  "@id": "https://www.gimosroofing.com/#webpage",
  "url": "https://www.gimosroofing.com/",
  "name": "Roofing Contractor in Jacksonville FL - Gimo's Roofing",
  "description": metadata.description,
  "isPartOf": { "@id": "https://www.gimosroofing.com/#website" },
  "about": { "@id": ORG_ID },
  "mainEntity": { "@id": ORG_ID }
}

const faqSchema = {
  "@id": "https://www.gimosroofing.com/#faq",
  "@type": "FAQPage",
  "isPartOf": { "@id": "https://www.gimosroofing.com/#webpage" },
  "publisher": { "@id": ORG_ID },
  "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
}

const videoSchema = {
  "@id": "https://www.gimosroofing.com/#videos",
  "@type": "ItemList",
  "name": "Gimo's Roofing Project Videos",
  "itemListElement": [
    {
      "@type": "VideoObject",
      "position": 2,
      "name": "Shingle Roof in progress",
      "description": "Behind the scenes on an active shingle roof installation in Jacksonville, FL by the Gimo's Roofing crew.",
      "thumbnailUrl": "https://img.youtube.com/vi/z_0CKskIgXc/maxresdefault.jpg",
      "uploadDate": "2024-04-15",
      "duration": "PT1M5S",
      "contentUrl": "https://www.youtube.com/watch?v=z_0CKskIgXc",
      "embedUrl": "https://www.youtube.com/embed/z_0CKskIgXc",
      "publisher": { "@id": ORG_ID }
    },
    {
      "@type": "VideoObject",
      "position": 1,
      "name": "Compilation of re-roof jobs!",
      "description": "A compilation of recent shingle re-roof projects Gimo's Roofing completed across Jacksonville and Northeast Florida.",
      "thumbnailUrl": "https://img.youtube.com/vi/aXKje0SbdD0/maxresdefault.jpg",
      "uploadDate": "2024-04-15",
      "duration": "PT1M39S",
      "contentUrl": "https://www.youtube.com/watch?v=aXKje0SbdD0",
      "embedUrl": "https://www.youtube.com/embed/aXKje0SbdD0",
      "publisher": { "@id": ORG_ID }
    },
    {
      "@type": "VideoObject",
      "position": 3,
      "name": "Re-roof process",
      "description": "See the step-by-step re-roof process Gimo's Roofing follows on Jacksonville homes.",
      "thumbnailUrl": "https://img.youtube.com/vi/MLenaCM8LyQ/maxresdefault.jpg",
      "uploadDate": "2024-04-15",
      "duration": "PT26S",
      "contentUrl": "https://www.youtube.com/watch?v=MLenaCM8LyQ",
      "embedUrl": "https://www.youtube.com/embed/MLenaCM8LyQ",
      "publisher": { "@id": ORG_ID }
    }
  ]
}

const regionalZones = [
  { name: 'The Beaches', areas: [['Jacksonville Beach', '/roofing-jacksonville-beach-fl'], ['Atlantic Beach', '/roofing-atlantic-beach-fl'], ['Neptune Beach', '/roofing-neptune-beach-fl'], ['Ponte Vedra Beach', '/roofing-ponte-vedra-beach-fl']], text: 'Salt air corrodes fasteners and flashing faster near the ocean, and coastal wind exposure is higher. Roofs here call for corrosion-resistant materials and carefully fastened, wind-rated installs.' },
  { name: 'Historic Core', areas: [['Riverside', '/roofing-riverside-fl'], ['San Marco', '/roofing-san-marco-fl']], text: 'Older homes often have aging decking, multiple past roof layers, and complex rooflines. A proper inspection and a full tear-off matter more here than a quick overlay.' },
  { name: 'Suburban Southside and Westbank', areas: [['Mandarin', '/roofing-mandarin-fl'], ['Southside', '/roofing-southside-jax-fl'], ['Orange Park', '/roofing-orange-park-fl']], text: 'Mature oak canopies drop debris and hold moisture, which speeds algae growth and wears shingles. Many roofs installed in the 1990s and 2000s are now reaching the end of their service life.' },
  { name: 'St. Johns and Nassau Counties', areas: [['St. Augustine', '/roofing-st-augustine-fl'], ['Nocatee', '/roofing-nocatee-fl'], ['Fernandina Beach', '/roofing-fernandina-beach-fl']], text: 'Newer communities often require HOA approval for color and material, while historic districts add their own review steps. We handle the paperwork along with the roof.' },
]

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [pageSchema, faqSchema, videoSchema] }) }} />
      {/* Hero: bright roof photo with an overlapping headline + quote form panel */}
      <PageHero
        image="/images/brick-home-shingle-roof-jacksonville-fl-hero.webp"
        alt="Shingle roof with dormers on a brick home in the Jacksonville FL area"
        imageTitle="Roofing services in Jacksonville FL"
        imagePosition="object-[50%_40%]"
        eyebrow="Gimo's Roofing"
        title="Roofing Contractor in Jacksonville FL"
        formLocation="Jacksonville"
      >
        <p className="text-lg text-gray-600">Gimo&apos;s Roofing is a licensed roofing contractor (FL CCC1332453) in Jacksonville (Jax), FL, serving all of Duval County since 2001. We replace roofs starting at $7,900 and repair them starting at $500. Homeowners rate us 5.0 stars across 121 Google reviews, and our crews have completed more than 500 roofs.</p>
      </PageHero>

      <ReviewRibbon />

      {/* Services: photo tiles on desktop, compact list on mobile */}
      <section className="py-16 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-center">Core Roofing Services in Jacksonville FL</h2>
          <p className="text-base text-gray-600 leading-relaxed text-center max-w-3xl mx-auto mt-4">We work on homes and commercial buildings across Jacksonville. We also install <Link href="/services/skylight-installation" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">skylights</Link> and repair <Link href="/services/chimney-repair" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">chimney flashing and caps</Link>. Read <Link href="/reviews" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">what our customers say</Link>, or see <Link href="/services" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">every roofing service</Link>.</p>
          <div className="mt-10 grid divide-y divide-gray-200 md:divide-y-0 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
            {roofingServices.map((service) => (
              <Link key={service.title} href={service.href} title={`${service.title} Services in Jacksonville FL`} className="service-tile group relative flex items-center gap-4 py-3 md:block md:py-0 md:aspect-[4/3] md:overflow-hidden">
                <div className="relative w-24 h-20 shrink-0 overflow-hidden md:absolute md:inset-0 md:w-full md:h-full">
                  <Image src={service.image} alt={service.alt} title={service.imgTitle} fill sizes="(max-width: 768px) 96px, (max-width: 1024px) 50vw, 33vw" className="object-cover md:group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                </div>
                <div className="min-w-0 flex-1 md:absolute md:inset-x-0 md:bottom-0 md:p-6 md:pr-20">
                  <h3 className="text-lg md:text-2xl font-bold text-secondary md:text-white">{service.title}</h3>
                  <p className="text-sm text-gray-600 md:text-gray-200 mt-1">{service.description}</p>
                </div>
                <span className="service-tile-corner hidden md:block" aria-hidden="true" />
                <svg className="w-5 h-5 shrink-0 text-secondary md:absolute md:bottom-3 md:right-3 md:z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AnswerTable
        id="roofing-costs"
        heading="Roofing Costs in Jacksonville FL"
        intro="Typical prices for the work we do most. You get a firm written price after a free inspection."
        columns={['Service', 'Typical price', 'Usual timing', 'What it covers']}
        rows={[
          [<Link key="a" href="/services/roof-replacement" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">Shingle roof replacement</Link>, 'From $7,900 ($4.50 to $8.00 per sq ft)', '1 to 3 days', 'Tear-off, underlayment, shingles, permit, and cleanup'],
          [<Link key="b" href="/services/metal-roofing" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">Metal roofing</Link>, 'From $15,000 ($8.50 to $15.00 per sq ft)', '2 to 4 days', 'Standing seam or screw-down panels with new underlayment'],
          [<Link key="c" href="/services/roof-repair" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">Roof repair</Link>, 'From $500', '1 to 2 business days', 'Leaks, flashing, pipe boots, and damaged shingles'],
          [<Link key="d" href="/services/emergency-roof-repair" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">Emergency tarping</Link>, '$300 to $800', '24/7 response', 'Covers the opening until a permanent repair'],
          [<Link key="e" href="/services/commercial-roofing" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">Commercial flat roof</Link>, '$7 to $13 per sq ft', 'Set by building size', 'TPO and other low-slope systems'],
          [<Link key="f" href="/services/roof-inspection" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">Roof inspection</Link>, 'Free', 'By appointment', 'Photos of problem areas and a written estimate'],
        ]}
        note={<>Prices depend on size, pitch, decking, and material. <Link href="/roof-financing-florida" className="font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-2">Roof financing</Link> is available on approved credit.</>}
      />

      <FinancingBand heading="Roof Financing Florida" covers="roof replacement and roof repair projects" applyId="cta-home-financing-banner-apply" />

      {/* AI-optimized services overview */}
      <section className="py-16 bg-gray-50" id="overview">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Roofing Jacksonville FL</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">Professional Roofing Services in Jacksonville, FL</h2>
          </div>
          <p className="text-lg text-gray-700 mb-4"><strong>Gimo&apos;s Roofing is a licensed roofing contractor in Jacksonville, FL (FL CCC1332453), in business since 2001.</strong> We handle <Link href="/services/roof-replacement" className="text-primary hover:underline">roof replacement</Link>, <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair</Link>, <Link href="/services/new-construction-roofing" className="text-primary hover:underline">new construction roofing</Link>, <Link href="/services/commercial-roofing" className="text-primary hover:underline">commercial roofing</Link>, <Link href="/services/metal-roofing" className="text-primary hover:underline">metal roofing</Link>, <Link href="/services/roof-gutter" className="text-primary hover:underline">gutter installation</Link>, and <Link href="/services/roof-waterproofing" className="text-primary hover:underline">roof waterproofing</Link>.</p>
          <p className="text-base text-gray-600 mb-6">Among roofing companies in Jacksonville FL, Gimo&apos;s Roofing stands apart for residential roofing Jacksonville FL homeowners trust and for commercial properties across Northeast Florida. Every job is backed by manufacturer warranties, and we run 24/7 <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair</Link> for storm damage and active leaks. <a href={estimateUrl} id="cta-snippet-services-estimate" target="_blank" rel="noopener" className="text-primary font-semibold hover:underline">Get a free estimate</a> or call <a href="tel:+19046065313" id="cta-snippet-services-call" className="text-primary font-semibold hover:underline">(904) 606-5313</a>.</p>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3 bg-white border-l-4 border-primary p-6 text-sm shadow-sm">
            <div><dt className="font-semibold text-secondary">Licensed and certified</dt><dd className="text-gray-600">FL CCC1332453, CertainTeed Certified</dd></div>
            <div><dt className="font-semibold text-secondary">Rating</dt><dd className="text-gray-600">5.0 stars across 121 Google reviews</dd></div>
            <div><dt className="font-semibold text-secondary">Starting prices</dt><dd className="text-gray-600">Roof repair from $500, roof replacement from $7,900</dd></div>
            <div><dt className="font-semibold text-secondary">Estimates and financing</dt><dd className="text-gray-600">Free estimates, financing available on approved credit</dd></div>
            <div><dt className="font-semibold text-secondary">Office</dt><dd className="text-gray-600">33 24th St E, Jacksonville, FL 32206</dd></div>
            <div><dt className="font-semibold text-secondary">Hours</dt><dd className="text-gray-600">Mon to Sat 8:00 AM to 5:30 PM, 24/7 emergency service</dd></div>
            <div className="sm:col-span-2"><dt className="font-semibold text-secondary">Service area</dt><dd className="text-gray-600">Duval, St. Johns, Clay, and Nassau counties, including Jacksonville, the Beaches, St. Augustine, Orange Park, and Fernandina Beach</dd></div>
          </dl>
        </div>
      </section>

      {/* Why Choose Us: cards over a crew photo */}
      <section className="relative py-16 overflow-hidden border-t-8 border-primary">
        <Image src="/images/roofing-crew-installation-action.webp" alt="Gimo's Roofing crew installing roof in Jacksonville FL" title="Gimo's Roofing crew installing roof in Jacksonville FL" fill sizes="100vw" className="object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-white/[0.88]" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title">Why Homeowners Trust Our Jacksonville Roofing Company</h2>
            <p className="text-base text-gray-700 max-w-3xl mx-auto mt-5"><strong>Gimo&apos;s Roofing is a licensed, locally owned roofing contractor in Jacksonville, FL with a 5.0-star rating across 500+ completed roofs.</strong> Among roofing companies and contractors in Jacksonville, our team is known for transparent pricing, manufacturer-backed warranties, and clear communication on every project, from a single repair to a full replacement.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="bg-white/90 shadow-md p-6 flex gap-4">
                <div className="shrink-0 w-14 h-14 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-7 h-7 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/></svg>
                </div>
                <div>
                  <h3 className="font-bold text-secondary text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-700 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instant estimator panel */}
      <section className="relative bg-white">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-primary" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 pt-14">
          <div className="bg-secondary text-white text-center px-6 py-12 shadow-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Get an Instant Estimate from Jacksonville&apos;s Best Roofers</h2>
            <p className="text-gray-300 mb-7">Use our free online estimator to price your roof in minutes, no appointment needed.</p>
            <a href={estimateUrl} id="cta-hero-estimator" target="_blank" rel="noopener" title="Start Your Free Roofing Estimate" className="btn-notch bg-primary text-secondary hover:bg-primary-light">Start Free Estimate</a>
          </div>
        </div>
      </section>

      <VideoFeature id="B6A8iC7iC3o" page="/" heading="Roofing Contractors at Work in Jacksonville" className="bg-white">
        <p>Our own crews do the work, and Ivan, the owner, gives the estimates. Watch them on a Jacksonville roof.</p>
        <p>Want to see more jobs? Visit the <Link href="/gallery" className="text-secondary font-semibold underline">roofing project gallery</Link>.</p>
      </VideoFeature>

      {/* Reviews Widget Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Customer Reviews</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">Gimo&apos;s Roofing Reviews from Jacksonville Homeowners</h2>
          </div>
          <TrustindexWidget src="https://cdn.trustindex.io/loader.js?bb29f2a7656c255c6a16cfadafe" />
          <p className="text-center mt-8"><Link href="/reviews" className="text-secondary font-semibold underline decoration-primary decoration-2 underline-offset-4">Read more customer reviews</Link></p>
        </div>
      </section>

      {/* Project steps, with financing as step 3 */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-center">How Your Roofing Project Works</h2>
          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projectSteps.map((step, i) => (
              <li key={step.title} className="bg-secondary text-white p-6 flex sm:flex-col items-center sm:text-center gap-5">
                <span className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary text-secondary text-3xl font-bold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-300">{step.text}</p>
                  {step.href && <Link href={step.href} title="Roof Financing in Florida" className="inline-block mt-2 text-sm font-semibold text-primary underline">Financing details</Link>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Recent Projects: Map + Videos */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Recent Projects</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">See Our Work Across <span className="text-primary">Northeast Florida</span></h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">Hover an address or click a pin to see photos from our completed roofing projects, then watch our crews install and repair roofs across Jacksonville and Northeast Florida.</p>
          </div>
          <div className="relative z-0 isolate">
            <ProjectsMapLoader />
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-secondary text-center mt-12 mb-6">Watch Our Crews in Action</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="aspect-video rounded-xl overflow-hidden shadow-md">
              <LiteYouTube id="aXKje0SbdD0" title="Compilation of re-roof jobs!" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden shadow-md">
              <LiteYouTube id="z_0CKskIgXc" title="Shingle Roof in progress" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden shadow-md">
              <LiteYouTube id="MLenaCM8LyQ" title="Re-roof process" />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-8">
            <Link href="/gallery" title="View Our Roofing Project Gallery" className="btn btn-primary px-6 py-3 text-center">View Full Gallery</Link>
            <Link href="/gallery#videos" title="View more Gimo's Roofing project videos" className="btn btn-secondary px-6 py-3 text-center">View More Videos</Link>
          </div>
        </div>
      </section>

      {/* Regional Expertise Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Local Expertise</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">How Roofing Needs Change Across Jacksonville</h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">From our Brentwood office, we reach every zone of Northeast Florida. Each one puts different demands on a roof.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {regionalZones.map((zone) => (
              <div key={zone.name} className="card p-6">
                <h3 className="text-lg font-bold text-secondary mb-2">{zone.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{zone.text}</p>
                <div className="flex flex-wrap gap-2">
                  {zone.areas.map(([label, href]) => (
                    <Link key={href} href={href} title={`Roofing in ${label}, FL`} className="bg-primary/10 text-secondary text-xs font-medium rounded-full px-3 py-1.5 hover:bg-primary/20 transition-colors">{label}</Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jacksonville weather, permits, and ZIP coverage */}
      <section className="py-16 bg-white" id="jacksonville-roofs">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title mb-8">What Jacksonville Roofs Are Up Against</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 text-gray-600">
            <div>
              <h3 className="text-xl font-bold text-secondary mb-2">Wind, Heat, and Heavy Rain</h3>
              <p>Roofs here are built for winds of 130 mph or more. Summer sun dries out shingles, and the rain that follows finds every weak flashing joint. Shaded roofs also grow algae, so we recommend algae-resistant shingles. See <Link href="/blog/best-roofing-materials-florida" className="text-primary hover:underline">how roofing materials compare in Florida</Link>.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary mb-2">Jacksonville Roofing Permits</h3>
              <p>The City of Jacksonville issues roof permits for most of Duval County. Jacksonville Beach, Atlantic Beach, and Neptune Beach run their own building departments. We check which office covers your address, apply for the permit, and meet the inspector.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary mb-2">The Florida 25% Rule</h3>
              <p>If more than 25% of a roof is repaired or replaced within 12 months, the whole roof may have to meet current code. Roofs built or replaced under the 2007 Florida Building Code or later are exempt, so only the repaired part has to meet it. Read our guide to <Link href="/blog/25-percent-roof-rule-florida" className="text-primary hover:underline">the 25% roof rule</Link>.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary mb-2">Jacksonville ZIP Codes We Cover</h3>
              <p>We work in every Jacksonville ZIP code. That includes 32202 and 32206 in downtown, Springfield, and Brentwood, 32204 and 32205 in Riverside and Avondale, 32207 in San Marco, 32210 and 32220 on the Westside, 32216, 32246, and 32256 in Southside, 32217 and 32257 in San Jose and Beauclerc, 32223 and 32258 in Mandarin, and 32224, 32225, and 32226 in Arlington, the Intracoastal area, and the Northside.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">About Gimo&apos;s Roofing</h2>
          </div>
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden shadow-lg relative aspect-[4/5]">
                <Image
                  src="/images/gimos-roofing-team-jacksonville.jpeg"
                  alt="Gimo's Roofing team serving Jacksonville FL homeowners"
                  title="The Gimo's Roofing team in Jacksonville, FL"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-3 space-y-5 text-gray-700 leading-relaxed text-base">
              <p>
                Founded in 2001, Gimo&apos;s Roofing has been serving Jacksonville and Northeast Florida for over 25 years. What started as a small family operation has grown into one of the area&apos;s most requested roofing contractors, with over 500 completed roofs and a 5-star rating across Google, Yelp, and Thumbtack. Every project we take on is led by an experienced crew, overseen by our founder, and backed by the manufacturer warranties our homeowners count on for decades.
              </p>
              <p>
                We install premium roofing systems from <a href="https://www.gaf.com/" target="_blank" rel="noopener" className="text-primary hover:underline">GAF</a> and <a href="https://www.owenscorning.com/en-us/roofing" target="_blank" rel="noopener" className="text-primary hover:underline">Owens Corning</a>, two of the most trusted brands in North American roofing, and we&apos;re fully licensed and insured under the <a href="https://www.myfloridalicense.com/DBPR/" target="_blank" rel="noopener" className="text-primary hover:underline">Florida DBPR</a>. From asphalt shingles and standing-seam metal to tile and commercial low-slope systems, our team matches the right material to your home, your budget, and Florida&apos;s climate.
              </p>
              <p>
                Whether you need a full <Link href="/services/roof-replacement" className="text-primary hover:underline">roof replacement</Link>, a quick <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair in Jacksonville</Link>, or 24/7 <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair</Link>{' '}after a storm, we show up on time, communicate clearly, and leave the jobsite cleaner than we found it. That&apos;s why so many Jacksonville homeowners refer us to their neighbors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local Context Section */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-4">Top-Rated Roofing Company Near Jacksonville</h2>
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                Gimo&apos;s Roofing has called Jacksonville home since 2001, with our office at 33 24th St E in the Brentwood neighborhood, close to I-95 and just north of downtown. That location puts most of Duval County within easy reach, whether your roofing job is scheduled or an emergency.
              </p>
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                From our Brentwood base we cover <a href="https://en.wikipedia.org/wiki/Riverside,_Jacksonville" target="_blank" rel="noopener" className="text-primary hover:underline">Riverside</a>, <a href="https://en.wikipedia.org/wiki/San_Marco,_Jacksonville" target="_blank" rel="noopener" className="text-primary hover:underline">San Marco</a>, and Mandarin, out to the beaches near <a href="https://en.wikipedia.org/wiki/Jacksonville_Beach,_Florida" target="_blank" rel="noopener" className="text-primary hover:underline">Jacksonville Beach</a> and <a href="https://en.wikipedia.org/wiki/Ponte_Vedra_Beach,_Florida" target="_blank" rel="noopener" className="text-primary hover:underline">Ponte Vedra</a>, along with downtown neighborhoods like Springfield and Avondale. Beyond roof replacement and repair, we provide gutter, skylight, and chimney flashing services across Northeast Florida, residential and commercial alike.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                We&apos;re in the office Monday through Saturday and run 24/7 emergency roof repair the rest of the time, backed by a 5.0 rating across 121 <a href="https://maps.app.goo.gl/hC3XuE5pKA2ypPAQA" target="_blank" rel="noopener" className="text-primary hover:underline">Google reviews</a>, the track record homeowners look for when they&apos;re trying to find the best roofer in Jacksonville rather than just the first name that shows up. Call <a href="tel:+19046065313" className="text-primary hover:underline">(904) 606-5313</a> any time for a free, honest assessment of your roof.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3442.7159054447884!2d-81.65529292381676!3d30.35902290359657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e44b1e311da61b%3A0xe141a9eec11ad009!2sGimo&#39;s%20Roofing!5e0!3m2!1sen!2s!4v1776240784782!5m2!1sen!2s"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gimo's Roofing location on Google Maps"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white" id="faq">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Gimo&apos;s Roofing Answers</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">Roofing FAQ</h2>
          </div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="relative py-16 text-white overflow-hidden bg-secondary">
        <div className="absolute inset-0">
          <Image src="/images/gimos-roofing-jacksonville.webp" alt="Gimo's Roofing serving Jacksonville FL neighborhoods" title="Gimo's Roofing - Serving Jacksonville FL Neighborhoods" fill sizes="100vw" className="object-cover opacity-30" loading="lazy" />
          <div className="absolute inset-0 bg-secondary/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Jacksonville Roofing Service Areas</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">Proudly Serving <span className="text-primary">Duval, St. Johns, Clay, and Nassau Counties</span></h2>
            <p className="text-base text-gray-300 max-w-2xl mx-auto">Proudly serving Duval, St. Johns, Clay, and Nassau counties. Among Jacksonville FL roofing companies, Gimo&apos;s is the name families across Northeast Florida recommend most.</p>
          </div>
          <div className="space-y-10">
            {Object.entries(serviceAreasByCounty).map(([county, areas]) => (
              <div key={county}>
                <h3 className="text-lg md:text-xl font-bold text-primary mb-4 text-center md:text-left">{county} County</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {areas.map((area) => (
                    <Link key={area.slug} href={`/${area.slug}`} title={`Roofing Services in ${area.name}, FL`} className="group bg-white/10 backdrop-blur-sm hover:bg-primary rounded-xl p-4 text-center transition-all">
                      <svg className="w-6 h-6 mx-auto mb-2 text-primary group-hover:text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                      <span className="block text-sm font-semibold group-hover:text-secondary">{area.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">Ready to Get Started?</p>
          <p className="text-base text-secondary/80 mb-6">Contact Jacksonville&apos;s best roofing company today. Get a free estimate from the roofing contractor Jacksonville FL trusts most.</p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <a href={estimateUrl} id="cta-home-bottom-estimate" target="_blank" rel="noopener" title="Get a Free Roofing Estimate Online" className="btn bg-secondary text-white hover:bg-secondary-light px-6 py-3 w-full sm:w-auto">Get Free Estimate</a>
            <a href="tel:+19046065313" id="cta-home-bottom-call" title="Call Gimo's Roofing Jacksonville" className="btn bg-white text-secondary hover:bg-gray-100 px-6 py-3 w-full sm:w-auto">Call (904) 606-5313</a>
            <a href={financingUrl} target="_blank" rel="noopener" title="Apply for Roofing Financing" className="btn bg-transparent border-2 border-secondary text-secondary hover:bg-secondary hover:text-white px-6 py-3 w-full sm:w-auto">Apply for Financing</a>
          </div>
        </div>
      </section>
    </>
  )
}
