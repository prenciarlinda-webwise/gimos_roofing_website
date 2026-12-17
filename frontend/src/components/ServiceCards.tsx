import Link from 'next/link'
import Image from 'next/image'

export interface ServiceCard {
  title: string
  text: string
  image: string
  alt: string
  href?: string
}

/** Photo cards for longer, locally written service blurbs. Compact rows on mobile. */
export default function ServiceCards({ services }: { services: ServiceCard[] }) {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-4 md:gap-6">
      {services.map((service) => {
        const content = (
          <>
            <div className="relative w-28 shrink-0 overflow-hidden md:w-full md:aspect-[16/10]">
              <Image src={service.image} alt={service.alt} title={service.title} fill sizes="(max-width: 768px) 112px, (max-width: 1024px) 50vw, 33vw" className="object-cover md:group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            </div>
            <div className="p-4 md:p-6 md:border-t-4 md:border-primary flex-1 min-w-0">
              <h3 className="text-lg md:text-xl font-bold text-secondary mb-1 md:mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.text}</p>
              {service.href && <span className="mt-3 hidden md:inline-block text-sm font-bold text-secondary underline decoration-primary decoration-2 underline-offset-4" aria-hidden="true">Learn more &rsaquo;</span>}
            </div>
          </>
        )
        const className = 'group flex w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] md:flex-col bg-white shadow-sm hover:shadow-lg transition-shadow'
        return service.href
          ? <Link key={service.title} href={service.href} className={className}>{content}</Link>
          : <div key={service.title} className={className}>{content}</div>
      })}
    </div>
  )
}
