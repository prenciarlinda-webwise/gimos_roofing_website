import Image from 'next/image'
import { projects } from '@/lib/galleryProjects'

// Approximate neighborhood/city centroids (public geography, not a business address).
const areas: Record<string, { name: string; locations: string[]; lat: number; lng: number; limit: number }> = {
  'jacksonville': { name: 'Jacksonville', locations: ['Jacksonville, FL'], lat: 30.3322, lng: -81.6557, limit: 6 },
  'nocatee': { name: 'Nocatee', locations: ['Nocatee, FL'], lat: 30.1010, lng: -81.4300, limit: 6 },
  'st-augustine': { name: 'St. Augustine', locations: ['St. Augustine, FL'], lat: 29.9012, lng: -81.3124, limit: 4 },
  'ponte-vedra-beach': { name: 'Ponte Vedra Beach', locations: ['Ponte Vedra Beach, FL'], lat: 30.2394, lng: -81.3856, limit: 4 },
  'orange-park': { name: 'Orange Park', locations: ['Orange Park, FL'], lat: 30.1661, lng: -81.7065, limit: 4 },
  'mandarin': { name: 'Mandarin', locations: ['Mandarin, FL'], lat: 30.1613, lng: -81.6360, limit: 4 },
  'atlantic-beach': { name: 'Atlantic Beach', locations: ['Atlantic Beach, FL'], lat: 30.3344, lng: -81.3984, limit: 4 },
  'jacksonville-beach': { name: 'Jacksonville Beach', locations: ['Jacksonville Beach, FL'], lat: 30.2947, lng: -81.3931, limit: 4 },
  'neptune-beach': { name: 'the Beaches', locations: ['Atlantic Beach, FL', 'Jacksonville Beach, FL'], lat: 30.3150, lng: -81.3970, limit: 4 },
  'fernandina-beach': { name: 'Fernandina Beach', locations: ['Fernandina Beach, FL'], lat: 30.6697, lng: -81.4626, limit: 4 },
  'riverside': { name: 'Riverside', locations: ['Riverside, FL'], lat: 30.3170, lng: -81.6970, limit: 4 },
  'san-marco': { name: 'San Marco', locations: ['San Marco, FL'], lat: 30.3020, lng: -81.6560, limit: 4 },
  'southside-jax': { name: 'Southside Jacksonville', locations: ['Southside Jacksonville, FL'], lat: 30.2500, lng: -81.5600, limit: 4 },
}

export default function AreaProjectPhotos({ area, exclude = [] }: { area: keyof typeof areas | string; exclude?: string[] }) {
  const cfg = areas[area]
  if (!cfg) return null
  const photos = projects
    .filter((p) => p.type !== 'Siding' && cfg.locations.includes(p.location) && !exclude.includes(p.image))
    .slice(0, cfg.limit)
  if (photos.length === 0) return null

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: `Recent roofing projects in ${cfg.name}`,
    publisher: { '@id': 'https://www.gimosroofing.com/#business' },
    associatedMedia: photos.map((p) => ({
      '@type': 'ImageObject',
      contentUrl: `https://www.gimosroofing.com${p.image}`,
      name: p.imgTitle,
      description: p.alt,
      creator: { '@id': 'https://www.gimosroofing.com/#business' },
      contentLocation: {
        '@type': 'Place',
        name: p.location,
        geo: { '@type': 'GeoCoordinates', latitude: cfg.lat, longitude: cfg.lng },
      },
    })),
  }

  const gridClass = photos.length === 1 ? 'max-w-2xl mx-auto'
    : photos.length === 2 ? 'sm:grid-cols-2 max-w-4xl mx-auto'
    : photos.length === 4 ? 'grid-cols-2 lg:grid-cols-4'
    : 'grid-cols-2 md:grid-cols-3'

  return (
    <section className="py-16 bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="section-title mb-2 text-center">Recent Roofing Projects in {cfg.name}</h2>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">Real Gimo&apos;s Roofing jobs completed in and around {cfg.name}.</p>
        <div className={`grid gap-4 ${gridClass}`}>
          {photos.map((p) => (
            <figure key={p.id} className="overflow-hidden shadow-md bg-gray-50">
              <div className="relative aspect-[4/3]">
                <Image src={p.image} alt={p.alt} title={p.imgTitle} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" loading="lazy" />
              </div>
              <figcaption className="px-3 py-2 text-sm text-gray-700">{p.title}, {p.location.replace(', FL', ' FL')}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
