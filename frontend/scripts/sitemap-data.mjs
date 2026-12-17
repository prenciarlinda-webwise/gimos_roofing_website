// Writes src/lib/sitemapData.json: the last git change and the images for each core, service, and
// city page. Run `npm run sitemap:data` after editing those pages, then commit the file. The Docker
// build has no .git folder, so this cannot run at build time.
import { execSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'

const app = 'src/app'
const paths = ['', 'about', 'contact', 'reviews', 'gallery', 'service-areas', 'services', 'roof-financing-florida', 'blog',
  ...readdirSync(`${app}/services`, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `services/${d.name}`),
  ...readdirSync(app).filter((d) => /^roofing-.*-fl$/.test(d) && d !== 'roofing-jacksonville-fl')]

const today = new Date().toISOString().slice(0, 10)
const out = {}
for (const p of paths) {
  const file = `${app}/${p ? p + '/' : ''}page.tsx`
  const dirty = execSync(`git status --porcelain -- ${file}`).toString().trim()
  const lastmod = dirty ? today : execSync(`git log -1 --format=%cs -- ${file}`).toString().trim()
  const images = [...new Set(readFileSync(file, 'utf8').match(/\/images\/[\w./-]+\.(?:webp|jpe?g|png)/g) ?? [])]
    .filter((i) => existsSync(`public${i}`)).slice(0, 10)
  out[`/${p}`] = { lastmod, images }
}
writeFileSync('src/lib/sitemapData.json', JSON.stringify(out, null, 2) + '\n')
console.log(`${paths.length} pages written`)
