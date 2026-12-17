import { blogPosts } from './blogData'
import { galleryVideos } from './galleryVideos'
import data from './sitemapData.json'

const SITE = 'https://www.gimosroofing.com'
const pages = data as Record<string, { lastmod: string; images: string[] }>

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const xml = (body: string) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { 'Content-Type': 'application/xml' } })
const image = (src: string) => `<image:image><image:loc>${SITE}${src}</image:loc></image:image>`
const url = (path: string, lastmod: string, images: string[] = []) => `<url><loc>${SITE}${path}</loc><lastmod>${lastmod}</lastmod>${images.map(image).join('')}</url>`
const urlset = (urls: string[], ns = 'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"') => xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" ${ns}>\n${urls.join('\n')}\n</urlset>`)

const isCity = (p: string) => p.startsWith('/roofing-')
const entries = (keep: (p: string) => boolean) => Object.entries(pages).filter(([p]) => keep(p))

// Scheduled posts join the sitemap on the first build after their publish date.
const today = new Date().toISOString().slice(0, 10)
const published = blogPosts.filter((p) => !p.publishDate || p.publishDate.slice(0, 10) <= today)
const postDate = (p: (typeof blogPosts)[number]) => { const d = (p.dateModified || p.date).slice(0, 10); return d > today ? today : d }

// The page that should rank for each video. Videos not listed here belong to the gallery.
const videoOwners: Record<string, string> = {
  B6A8iC7iC3o: '/', aXKje0SbdD0: '/', z_0CKskIgXc: '/', MLenaCM8LyQ: '/',
  UZGv05NUV9k: '/services/roof-replacement',
  QK72esTbgFc: '/services/roof-repair',
  VDioDNEiR4I: '/services/commercial-roofing',
  xu2wsK0ZkV0: '/services/new-construction-roofing',
  vwdklCHAHds: '/blog/shingle-reroof-project-video',
  syUgpECQhn4: '/blog/day-on-the-roof-with-gimos-roofing',
}

const latest = (dates: string[]) => dates.sort().at(-1) ?? today

export const coreSitemap = () => urlset(entries((p) => !isCity(p) && p !== '/blog').map(([p, d]) => url(p, d.lastmod, d.images)))
export const locationSitemap = () => urlset(entries(isCity).map(([p, d]) => url(p, d.lastmod, d.images)))
export const blogSitemap = () => urlset([
  url('/blog', latest(published.map(postDate))),
  ...published.map((p) => url(`/blog/${p.slug}`, postDate(p), p.image ? [p.image] : [])),
])

export const videoSitemap = () => {
  const byPage = new Map<string, string[]>()
  for (const v of galleryVideos) {
    const page = videoOwners[v.id] ?? '/gallery'
    const entry = `<video:video><video:thumbnail_loc>https://img.youtube.com/vi/${v.id}/hqdefault.jpg</video:thumbnail_loc><video:title>${esc(v.title)}</video:title><video:description>${esc(v.description)}</video:description><video:player_loc>https://www.youtube.com/embed/${v.id}</video:player_loc><video:publication_date>${v.uploadDate}</video:publication_date></video:video>`
    byPage.set(page, [...(byPage.get(page) ?? []), entry])
  }
  return urlset([...byPage].map(([page, videos]) => `<url><loc>${SITE}${page}</loc>${videos.join('')}</url>`), 'xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"')
}

export const sitemapIndex = () => {
  const files = [
    ['sitemap-core.xml', latest(entries((p) => !isCity(p)).map(([, d]) => d.lastmod))],
    ['sitemap-locations.xml', latest(entries(isCity).map(([, d]) => d.lastmod))],
    ['sitemap-blog.xml', latest(published.map(postDate))],
    ['sitemap-videos.xml', latest(galleryVideos.map((v) => v.uploadDate.slice(0, 10)))],
  ]
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${files.map(([f, d]) => `<sitemap><loc>${SITE}/${f}</loc><lastmod>${d}</lastmod></sitemap>`).join('\n')}\n</sitemapindex>`)
}
