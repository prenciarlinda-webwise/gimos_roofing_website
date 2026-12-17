import { Metadata } from 'next'
import RedirectNotice from '@/components/RedirectNotice'

// Merged into the homepage. nginx 301s this URL to /.
export const metadata: Metadata = {
  title: { absolute: "Page Moved - Gimo's Roofing" },
  alternates: { canonical: 'https://www.gimosroofing.com/' },
}

export default function Page() {
  return <RedirectNotice to="/" label="Go to Gimo's Roofing in Jacksonville FL" />
}
