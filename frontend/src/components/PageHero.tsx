import { ReactNode } from 'react'
import Image from 'next/image'
import HeroQuoteForm from './HeroQuoteForm'

const estimateUrl = 'https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing'

interface PageHeroProps {
  image: string
  alt: string
  imageTitle: string
  /** Tailwind object-position class, for choosing which part of the photo stays visible */
  imagePosition?: string
  /** Small line (or breadcrumb) above the headline */
  eyebrow: ReactNode
  title: string
  /** Line under the headline */
  children: ReactNode
  formLocation: string
  formHeading?: string
  formService?: string
  /** Puts a large call button first, for emergency pages */
  callFirst?: boolean
}

/** Bright job photo with an overlapping headline and quote form panel. */
export default function PageHero({ image, alt, imageTitle, imagePosition = 'object-center', eyebrow, title, children, formLocation, formHeading, formService, callFirst = false }: PageHeroProps) {
  return (
    <section className="relative mt-20 md:mt-0 bg-white">
      <div className="relative h-72 sm:h-96 lg:h-[31rem] overflow-hidden">
        <Image src={image} alt={alt} title={imageTitle} fill sizes="100vw" className={`object-cover ${imagePosition}`} priority />
        <div className="hero-slope hero-slope-navy" aria-hidden="true" />
        <div className="hero-slope hero-slope-gold" aria-hidden="true" />
        <div className="hero-slope hero-slope-white" aria-hidden="true" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 -mt-10 lg:-mt-40">
        <div className="grid lg:grid-cols-5 shadow-2xl">
          <div className="lg:col-span-3 bg-white p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
            <div className="text-lg md:text-xl font-semibold text-secondary mb-1">{eyebrow}</div>
            <h1 className={`${title.length > 34 ? 'text-3xl md:text-4xl xl:text-5xl' : 'text-4xl md:text-5xl xl:text-6xl'} font-extrabold leading-[1.1] mb-4 text-secondary [text-wrap:balance]`}>{title}</h1>
            <div className="mb-7">{children}</div>
            {callFirst ? (
              <div className="flex flex-col items-stretch sm:items-start gap-4">
                <a href="tel:+19046065313" id="cta-hero-call" title="Call Gimo's Roofing Jacksonville" className="btn-notch bg-primary text-secondary hover:bg-primary-light text-lg sm:text-xl md:text-2xl px-4 py-5 md:py-6 md:px-10 whitespace-nowrap">Call Now: (904) 606-5313</a>
                <a href={estimateUrl} id="cta-hero-estimate" target="_blank" rel="noopener" title="Get a Free Roofing Estimate Online" className="text-center font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-4">Not urgent? Get a free estimate online</a>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a href={estimateUrl} id="cta-hero-estimate" target="_blank" rel="noopener" title="Get a Free Roofing Estimate Online" className="btn-notch bg-primary text-secondary hover:bg-primary-light">Get Free Estimate</a>
                <a href="tel:+19046065313" id="cta-hero-call" title="Call Gimo's Roofing Jacksonville" className="btn-notch bg-secondary text-white hover:bg-secondary-light">(904) 606-5313</a>
              </div>
            )}
            <p className="mt-5 text-sm font-medium text-gray-600">Licensed and insured, FL License #CCC1332453. CertainTeed Certified.</p>
          </div>
          <div className="lg:col-span-2 bg-secondary">
            <HeroQuoteForm location={formLocation} heading={formHeading} service={formService} tone="dark" />
          </div>
        </div>
      </div>
    </section>
  )
}
