// Merged blog posts. The 301s live in nginx.conf, public/_redirects and next.config.js;
// blog/[slug]/page.tsx also builds a fallback page for each old slug.
export const blogRedirects: Record<string, { to: string; label: string }> = {
  'roof-replacement-cost-guide-jacksonville': { to: '/blog/roof-replacement-cost-jacksonville-fl', label: 'Go to the Jacksonville roof replacement cost guide' },
  'how-to-choose-roofing-contractor-jacksonville': { to: '/blog/best-roofing-companies-jacksonville-fl', label: 'Go to the Jacksonville roofing company guide' },
  'jacksonville-roofing-contractor-guide': { to: '/blog/best-roofing-companies-jacksonville-fl', label: 'Go to the Jacksonville roofing company guide' },
}
