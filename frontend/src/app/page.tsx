import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FAQ from '@/components/FAQ'
import LiteYouTube from '@/components/LiteYouTube'
import ProjectsMapLoader from '@/components/ProjectsMapLoader'
import TrustindexWidget from '@/components/TrustindexWidget'

export const metadata: Metadata = {
  title: { absolute: "Roofing Jacksonville FL - 5-Star Roofers - Gimo's Roofing" },
  description: "Looking for trusted roofing companies in Jacksonville FL? Gimo's Roofing delivers 5-star roof replacement & repair. Free estimates. Call (904) 606-5313!",
  openGraph: {
    title: "Roofing Jacksonville FL - 5-Star Roofers - Gimo's Roofing",
    description: "Trusted roofer Jacksonville homeowners rely on. 500+ roofs completed, 5-star reviews, roof repair in Jacksonville FL. Call (904) 606-5313.",
    url: "https://www.gimosroofing.com",
    images: [
      {
        url: "https://www.gimosroofing.com/images/gimos-roofing-jacksonville.webp",
        width: 1200,
        height: 630,
        alt: "Gimo's Roofing - Best Roofing Company Jacksonville FL",
      },
    ],
  },
  alternates: {
    canonical: "https://www.gimosroofing.com",
  },
}

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'
const financingUrl = 'https://application.enerbank.com/#/link?spnum=8007747598&cid=118584&promo=DEL2625&loamt='

const roofingServices = [
  { title: 'Roof Replacement', description: 'Complete roof replacement with premium materials. Starting at $7,900 with financing available.', href: '/services/roof-replacement', image: '/images/home-page-roofing-services.webp', alt: 'Roof Replacement in Jacksonville FL', imgTitle: 'Roof Replacement in Jacksonville FL' },
  { title: 'Roof Repair', description: 'Fast, reliable roof repairs for leaks, storm damage, and general wear. Starting at $500.', href: '/services/roof-repair', image: '/images/roof-repair-in-progress-jacksonville.webp', alt: 'Roof Repair in Jacksonville FL', imgTitle: 'Roof Repair in Jacksonville FL' },
  { title: 'New Construction', description: 'Expert roofing for new home builds. We partner with builders and homeowners.', href: '/services/new-construction-roofing', image: '/images/new-roof-installation-blue-house-florida.webp', alt: 'New Construction Roofing in Jacksonville FL', imgTitle: 'New Construction Roofing in Jacksonville FL' },
  { title: 'Commercial Roofing', description: 'Professional commercial roofing services for businesses in Jacksonville.', href: '/services/commercial-roofing', image: '/images/commercial-roofing-services.webp', alt: 'Commercial Roofing in Jacksonville FL', imgTitle: 'Commercial Roofing in Jacksonville FL' },
  { title: 'Metal Roofing', description: 'Standing seam and metal roofing built for Florida. Wind resistance to 140+ mph and a 40-70 year lifespan.', href: '/services/metal-roofing', image: '/images/green-metal-roof-residential.webp', alt: 'Metal Roofing in Jacksonville FL', imgTitle: 'Metal Roofing in Jacksonville FL' },
  { title: 'Gutters', description: 'Seamless gutter installation, repair, and replacement to protect your roof and foundation from heavy rain.', href: '/services/roof-gutter', image: '/images/completed-roof-project-jacksonville.webp', alt: 'Gutter installation and repair in Jacksonville FL', imgTitle: 'Gutter Installation and Repair in Jacksonville FL' },
  { title: 'Roof Waterproofing', description: 'Roof coatings and waterproofing that seal leaks and extend the life of flat and low-slope roofs.', href: '/services/roof-waterproofing', image: '/images/roof-leak-emergency-repair.webp', alt: 'Roof waterproofing in Jacksonville FL', imgTitle: 'Roof Waterproofing in Jacksonville FL' }
]

const sidingServices = [
  { title: 'Siding Installation', description: 'Transform your home with professional siding installation. Vinyl, fiber cement & more.', href: '/services/siding-installation', image: '/images/siding-installation-close-up-jacksonville-fl.webp', alt: 'Siding Installation in Jacksonville FL', imgTitle: 'Siding Installation in Jacksonville FL' },
  { title: 'Siding Repair', description: 'Expert siding repairs to restore protection and curb appeal to your home.', href: '/services/siding-repair', image: '/images/hardie-board-siding-close-up-jacksonville-fl.webp', alt: 'Siding Repair in Jacksonville FL', imgTitle: 'Siding Repair in Jacksonville FL' }
]


const whyChooseUs = [
  { title: 'Licensed & Insured', description: 'Fully licensed contractor with comprehensive insurance.' },
  { title: 'Free Estimates', description: 'No-obligation estimates with transparent pricing.' },
  { title: 'Financing Available', description: 'Flexible financing options for your project.' },
  { title: 'Warranty Protection', description: 'Industry-leading warranties on materials and labor.' },
  { title: 'Local Expertise', description: 'Jacksonville climate and building code experts.' },
  { title: 'Quality Materials', description: 'Premium materials from GAF and Owens Corning.' }
]

const faqs = [
  { question: 'How much does a new roof cost in Jacksonville, FL?', answer: 'The cost of a new roof in Jacksonville typically ranges from $7,900 to $25,000+ depending on the size of your home, materials chosen, and complexity. We offer free estimates and financing options.' },
  { question: 'How long does a roof replacement take?', answer: 'Most residential roof replacements are completed within 1-3 days, depending on size and complexity.' },
  { question: 'Do you offer emergency roof repair services?', answer: 'Yes! We offer 24/7 emergency roof repair services throughout Jacksonville for storm damage and active leaks. Visit our emergency roof repair page or call (904) 606-5313 for immediate assistance.' },
  { question: 'What types of roofing materials do you install?', answer: 'We install asphalt shingles, metal roofing, tile roofing, and various commercial roofing systems.' },
  { question: 'Are you licensed and insured?', answer: "Yes, Gimo's Roofing is fully licensed and insured in Florida with comprehensive liability and workers comp coverage." },
  { question: 'Do you provide warranties on your work?', answer: 'Yes! We provide manufacturer warranties on materials and our own workmanship warranty.' },
  { question: 'How do I find a reliable roofer in Jacksonville FL?', answer: "Verify the license at myfloridalicense.com, confirm liability and workers comp insurance, and check local reviews before hiring. Gimo's Roofing is FL licensed CCC1332453, CertainTeed Certified, and rated 5.0 stars across 114+ reviews, the kind of track record that separates an established local roofer in Jacksonville FL from an out-of-town crew passing through after a storm." }
]

const serviceAreasWithUrls = [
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

const serviceAreasByCounty = serviceAreasWithUrls.reduce<Record<string, typeof serviceAreasWithUrls>>((acc, area) => {
  (acc[area.county] = acc[area.county] || []).push(area)
  return acc
}, {})

const StarIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
)

const ORG_ID = "https://www.gimosroofing.com/#organization"

const faqSchema = {
  "@context": "https://schema.org",
  "@id": "https://www.gimosroofing.com/#faq",
  "@type": "FAQPage",
  "mainEntityOfPage": "https://www.gimosroofing.com/",
  "publisher": { "@id": ORG_ID },
  "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
}

const videoSchema = {
  "@context": "https://schema.org",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-24 md:pt-0">
        <div className="absolute inset-0">
          <Image src="/images/roofing-jacksonville-hero.webp" alt="Professional roofing team installing residential shingles for roofing in Jacksonville FL" title="Professional roofing services in Jacksonville FL" fill sizes="100vw" className="object-cover" priority />
          {/* Background video plays on all breakpoints (source is an 8.8MB muted
              clip, unlike the original 78MB file that forced the desktop-only
              split). preload="none" keeps the video out of the critical path so the
              Image above still resolves LCP; poster falls back to the hero image if
              autoplay is blocked. Client direction 2026-09-02: enable on mobile.
              Source is the full, untrimmed crew tear-off/reroof clip (2026-09-15,
              client direction: use the whole video, no cuts) - object-cover
              center-crops the 16:9 source on narrow/portrait viewports, and the
              action stays reasonably centered in frame throughout. */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster="/images/roofing-jacksonville-hero.webp"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/images/reroof-tear-off-crew-jacksonville-fl-hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-secondary/70"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 w-full">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="text-white">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4"><span className="text-primary">Jacksonville Roofing Company</span> - Trusted Roofers in Jacksonville FL</h1>
              <p className="text-base text-gray-300 mb-6 leading-relaxed max-w-lg">Looking for a reliable roofer Jacksonville homeowners trust? Gimo&apos;s Roofing is a premier provider of <Link href="/roofing-jacksonville-fl" className="text-primary hover:underline">roofing in Jacksonville, FL</Link>, delivering 500+ completed roofs with 5-star reviews. From <Link href="/services/roof-replacement" className="text-primary hover:underline">roof replacement</Link> to precision <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair in Jacksonville FL</Link>, we offer licensed residential and commercial solutions across Northeast Florida.</p>

              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1.5 text-xs font-medium">Licensed & Insured</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a href={estimateUrl} id="cta-hero-estimate" target="_blank" rel="noopener" title="Get a Free Roofing Estimate Online" className="btn btn-primary px-6 py-3 w-full sm:w-auto">Get Free Estimate</a>
                <a href="tel:+19046065313" id="cta-hero-call" title="Call Gimo's Roofing Jacksonville" className="btn btn-secondary px-6 py-3 border-white text-white hover:bg-white hover:text-secondary w-full sm:w-auto">(904) 606-5313</a>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <h2 className="text-xl font-bold text-secondary mb-2">Get an Instant Estimate from Jacksonville&apos;s Best Roofers</h2>
                <p className="text-gray-600 text-sm mb-4">Use our free online estimator tool for an instant quote</p>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                    </div>
                    <h3 className="font-semibold text-secondary mb-1">Instant Online Estimator</h3>
                    <p className="text-gray-500 text-sm mb-4">Get a detailed estimate in minutes - no appointment needed</p>
                    <a href={estimateUrl} id="cta-hero-estimator" target="_blank" rel="noopener" title="Start Your Free Roofing Estimate" className="btn btn-primary w-full py-3">Start Free Estimate</a>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm mb-2">Or call us directly</p>
                    <a href="tel:+19046065313" title="Call Gimo's Roofing Jacksonville" className="text-xl font-bold text-secondary hover:text-primary transition-colors">(904) 606-5313</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financing Banner */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-primary to-primary-dark text-secondary" id="financing">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-bold mb-3">Roof Financing Florida</h2>
            <p className="text-base md:text-lg text-secondary/80 max-w-2xl">Flexible financing with Gimo&apos;s Roofing makes a roof replacement or repair in Jacksonville fit your budget. Quick online application, no surprises. <Link href="/roof-financing-florida" title="Roof Financing in Florida" className="font-semibold underline">See financing details</Link>.</p>
          </div>
          <div className="w-full md:w-auto shrink-0 flex flex-col md:flex-row items-center justify-center gap-3">
            <span className="flex items-center gap-2 font-bold text-secondary text-sm uppercase tracking-wide" aria-hidden="true">
              <span className="hidden md:inline">Check your rate in minutes</span>
              <svg className="hidden md:block w-9 h-9 arrow-nudge-right" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
              <svg className="md:hidden w-8 h-8 arrow-nudge-down" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6" /></svg>
            </span>
            <a href={financingUrl} id="cta-home-financing-banner-apply" target="_blank" rel="noopener" title="Apply for Roofing Financing" className="btn cta-pulse bg-secondary text-white hover:bg-secondary-light px-8 py-3 text-center w-full md:w-auto">Apply for Financing</a>
          </div>
        </div>
      </section>

      {/* AI-optimized services overview */}
      <section className="py-14 bg-white" id="overview">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Roofing Jacksonville FL</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">Professional Roofing Services in Jacksonville, FL</h2>
          </div>
          <p className="text-lg text-gray-700 mb-4"><strong>Gimo&apos;s Roofing is a licensed roofing contractor in Jacksonville, FL (FL CCC1332453), in business since 2001.</strong> We handle <Link href="/services/roof-replacement" className="text-primary hover:underline">roof replacement</Link>, <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair</Link>, <Link href="/services/new-construction-roofing" className="text-primary hover:underline">new construction roofing</Link>, <Link href="/services/commercial-roofing" className="text-primary hover:underline">commercial roofing</Link>, <Link href="/services/metal-roofing" className="text-primary hover:underline">metal roofing</Link>, <Link href="/services/roof-gutter" className="text-primary hover:underline">gutter installation</Link>, and <Link href="/services/roof-waterproofing" className="text-primary hover:underline">roof waterproofing</Link>, plus <Link href="/services/siding-installation" className="text-primary hover:underline">siding installation</Link> and <Link href="/services/siding-repair" className="text-primary hover:underline">siding repair</Link>.</p>
          <p className="text-base text-gray-600 mb-6">Among roofing companies in Jacksonville FL, Gimo&apos;s Roofing stands apart for residential roofing Jacksonville FL homeowners trust and for commercial properties across Northeast Florida. Every job is backed by manufacturer warranties, and we run 24/7 <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair</Link> for storm damage and active leaks. <a href={estimateUrl} id="cta-snippet-services-estimate" target="_blank" rel="noopener" className="text-primary font-semibold hover:underline">Get a free estimate</a> or call <a href="tel:+19046065313" id="cta-snippet-services-call" className="text-primary font-semibold hover:underline">(904) 606-5313</a>.</p>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3 bg-gray-50 rounded-2xl p-6 text-sm">
            <div><dt className="font-semibold text-secondary">Licensed and certified</dt><dd className="text-gray-600">FL CCC1332453, CertainTeed Certified</dd></div>
            <div><dt className="font-semibold text-secondary">Rating</dt><dd className="text-gray-600">5.0 stars across 114 Google reviews</dd></div>
            <div><dt className="font-semibold text-secondary">Starting prices</dt><dd className="text-gray-600">Roof repair from $500, roof replacement from $7,900</dd></div>
            <div><dt className="font-semibold text-secondary">Estimates and financing</dt><dd className="text-gray-600">Free estimates, financing available</dd></div>
            <div><dt className="font-semibold text-secondary">Office</dt><dd className="text-gray-600">33 24th St E, Jacksonville, FL 32206</dd></div>
            <div><dt className="font-semibold text-secondary">Hours</dt><dd className="text-gray-600">Mon to Sat 8:00 AM to 5:30 PM, 24/7 emergency service</dd></div>
            <div className="sm:col-span-2"><dt className="font-semibold text-secondary">Service area</dt><dd className="text-gray-600">Duval, St. Johns, Clay, and Nassau counties, including Jacksonville, the Beaches, St. Augustine, Orange Park, and Fernandina Beach</dd></div>
          </dl>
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

      {/* Services Section */}
      <section className="py-16 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4">
          {/* Roofing Services */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </div>
              <h2 className="text-xl font-bold text-secondary">Our Roofing Services</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {roofingServices.map((service) => (
                <Link key={service.title} href={service.href} title={`${service.title} Services in Jacksonville FL`} className="group">
                  <div className="card h-full border border-gray-100 hover:border-primary/30 overflow-hidden">
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <Image src={service.image} alt={service.alt} title={service.imgTitle} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    </div>
                    <div className="p-5">
                      <h4 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">{service.title}</h4>
                      <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                      <span className="inline-flex items-center text-primary text-sm font-semibold">Learn More <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Siding Services */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
              <h2 className="text-xl font-bold text-secondary">Siding Services in Jacksonville, FL</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {sidingServices.map((service) => (
                <Link key={service.title} href={service.href} title={`${service.title} Services in Jacksonville FL`} className="group">
                  <div className="card h-full border border-gray-100 hover:border-primary/30 overflow-hidden">
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <Image src={service.image} alt={service.alt} title={service.imgTitle} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    </div>
                    <div className="p-5">
                      <h4 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">{service.title}</h4>
                      <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                      <span className="inline-flex items-center text-primary text-sm font-semibold">Learn More <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg></span>
                    </div>
                  </div>
                </Link>
              ))}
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
                From our Brentwood base we cover <a href="https://en.wikipedia.org/wiki/Riverside,_Jacksonville" target="_blank" rel="noopener" className="text-primary hover:underline">Riverside</a>, <a href="https://en.wikipedia.org/wiki/San_Marco,_Jacksonville" target="_blank" rel="noopener" className="text-primary hover:underline">San Marco</a>, and Mandarin, out to the beaches near <a href="https://en.wikipedia.org/wiki/Jacksonville_Beach,_Florida" target="_blank" rel="noopener" className="text-primary hover:underline">Jacksonville Beach</a> and <a href="https://en.wikipedia.org/wiki/Ponte_Vedra_Beach,_Florida" target="_blank" rel="noopener" className="text-primary hover:underline">Ponte Vedra</a>, along with downtown neighborhoods like Springfield and Avondale. Beyond roof replacement and repair, we provide siding, gutter, and chimney services across Northeast Florida, residential and commercial alike.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                We&apos;re in the office Monday through Saturday and run 24/7 emergency roof repair the rest of the time, backed by a 5.0 rating across 114 <a href="https://maps.app.goo.gl/hC3XuE5pKA2ypPAQA" target="_blank" rel="noopener" className="text-primary hover:underline">Google reviews</a>, the track record homeowners look for when they&apos;re trying to find the best roofer in Jacksonville rather than just the first name that shows up. Call <a href="tel:+19046065313" className="text-primary hover:underline">(904) 606-5313</a> any time for a free, honest assessment of your roof.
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

      {/* Reviews Widget Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Customer Reviews</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">Gimo&apos;s Roofing Reviews from Jacksonville Homeowners</h2>
          </div>
          <TrustindexWidget src="https://cdn.trustindex.io/loader.js?bb29f2a7656c255c6a16cfadafe" />
        </div>
      </section>

      {/* Recent Projects: Map + Videos */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Recent Projects</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">See Our Work Across <span className="text-primary">Northeast Florida</span></h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">Hover an address or click a pin to see photos from our completed roofing projects, then watch our crews install and repair roofs across Jacksonville and Northeast Florida.</p>
          </div>
          <ProjectsMapLoader />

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
                Whether you need a full <Link href="/services/roof-replacement" className="text-primary hover:underline">roof replacement</Link>, a quick <Link href="/services/roof-repair" className="text-primary hover:underline">roof repair in Jacksonville</Link>, or 24/7 <Link href="/services/emergency-roof-repair" className="text-primary hover:underline">emergency roof repair</Link> after a storm, we show up on time, communicate clearly, and leave the jobsite cleaner than we found it. That&apos;s why so many Jacksonville homeowners refer us to their neighbors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-primary font-semibold text-xs uppercase tracking-wider mb-3">Why Choose Us</span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-4">Why Homeowners Trust Our Jacksonville Roofing Company</h2>
              <p className="text-base text-gray-600 mb-6"><strong>Gimo&apos;s Roofing is a licensed, locally owned roofing contractor in Jacksonville, FL with a 5.0-star rating across 500+ completed roofs.</strong> Among roofing companies and contractors in Jacksonville, our team is known for transparent pricing, manufacturer-backed warranties, and clear communication on every project, from a single repair to a full replacement.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {whyChooseUs.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary text-sm mb-0.5">{item.title}</h3>
                      <p className="text-gray-600 text-xs">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl relative">
                <Image src="/images/roofing-crew-installation-action.webp" alt="Gimo's Roofing crew installing roof in Jacksonville FL" title="Gimo's Roofing crew installing roof in Jacksonville FL" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <StarIcon />
                  </div>
                  <div>
                    <div className="font-bold text-secondary">5.0 Rating</div>
                    <div className="text-xs text-gray-500">Google, Yelp & Thumbtack</div>
                  </div>
                </div>
              </div>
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
