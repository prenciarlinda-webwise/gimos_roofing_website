import { ReactNode } from 'react'
import LiteYouTube from './LiteYouTube'
import { galleryVideos } from '@/lib/galleryVideos'

const SITE = 'https://www.gimosroofing.com'

/** One project video with its text. Only a poster loads until the visitor presses play. */
export default function VideoFeature({ id, heading, children, page, className = 'bg-gray-50' }: { id: string; heading: string; children: ReactNode; page: string; className?: string }) {
  const video = galleryVideos.find((v) => v.id === id)
  if (!video) throw new Error(`Video ${id} is not in galleryVideos.ts`)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${SITE}${page}#video`,
    name: video.title,
    description: video.description,
    thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    uploadDate: video.uploadDate,
    ...('duration' in video && video.duration ? { duration: video.duration } : {}),
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    embedUrl: `https://www.youtube.com/embed/${id}`,
    publisher: { '@id': `${SITE}/#business` },
  }

  return (
    <section className={`py-16 ${className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <div className="aspect-video overflow-hidden border-b-8 border-primary">
          <LiteYouTube id={id} title={video.title} />
        </div>
        <div>
          <h2 className="section-title mb-4">{heading}</h2>
          <div className="text-gray-600 space-y-4">{children}</div>
        </div>
      </div>
    </section>
  )
}
