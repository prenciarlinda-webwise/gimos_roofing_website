'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navLinks = [
  { name: "Home", href: "/", title: "Gimo's Roofing Home" },
  { name: "Services", href: "/services", hasDropdown: true, title: "Roofing & Siding Services" },
  { name: "Service Areas", href: "/service-areas", hasDropdown: true, title: "Jacksonville Roofing Service Areas" },
  { name: "Financing", href: "/roof-financing-florida", title: "Roof Financing Florida" },
  { name: "About", href: "/about", title: "About Gimo's Roofing" },
  { name: "Gallery", href: "/gallery", title: "Roofing Project Gallery" },
  { name: "Blog", href: "/blog", title: "Jacksonville Roofing Blog" },
  { name: "Contact", href: "/contact", title: "Contact Gimo's Roofing" },
]

const roofingLinks = [
  { name: "24/7 Emergency Repair", href: "/services/emergency-roof-repair", title: "Emergency Roof Repair Jacksonville FL" },
  { name: "New Construction", href: "/services/new-construction-roofing", title: "New Construction Roofing Jacksonville" },
  { name: "Roof Replacement", href: "/services/roof-replacement", title: "Roof Replacement Jacksonville FL" },
  { name: "Roof Repair", href: "/services/roof-repair", title: "Roof Repair Jacksonville FL" },
  { name: "Commercial Roofing", href: "/services/commercial-roofing", title: "Commercial Roofing Jacksonville FL" },
  { name: "Metal Roofing", href: "/services/metal-roofing", title: "Metal Roofing Jacksonville FL" },
  { name: "Roof Waterproofing", href: "/services/roof-waterproofing", title: "Roof Waterproofing Jacksonville FL" },
  { name: "Chimney Repair", href: "/services/chimney-repair", title: "Chimney Repair & Cap Replacement Jacksonville FL" },
  { name: "Roof Inspection", href: "/services/roof-inspection", title: "Roof Inspection Jacksonville FL" },
  { name: "Skylight Installation", href: "/services/skylight-installation", title: "Skylight Installation & Repair Jacksonville FL" },
]

const gutterLinks = [
  { name: "Gutters", href: "/services/roof-gutter", title: "Gutter Installation & Repair Jacksonville FL" },
]

const sidingLinks = [
  { name: "Siding Installation", href: "/services/siding-installation", title: "Siding Installation Jacksonville FL" },
  { name: "Siding Repair", href: "/services/siding-repair", title: "Siding Repair Jacksonville FL" },
]

const locationLinks = [
  { name: "Jacksonville", href: "/roofing-jacksonville-fl", title: "Roofing Jacksonville FL" },
  { name: "Jacksonville Beach", href: "/roofing-jacksonville-beach-fl", title: "Roofing Jacksonville Beach FL" },
  { name: "Atlantic Beach", href: "/roofing-atlantic-beach-fl", title: "Roofing Atlantic Beach FL" },
  { name: "Neptune Beach", href: "/roofing-neptune-beach-fl", title: "Roofing Neptune Beach FL" },
  { name: "Ponte Vedra Beach", href: "/roofing-ponte-vedra-beach-fl", title: "Roofing Ponte Vedra Beach FL" },
  { name: "Nocatee", href: "/roofing-nocatee-fl", title: "Roofing Nocatee FL" },
  { name: "St. Augustine", href: "/roofing-st-augustine-fl", title: "Roofing St. Augustine FL" },
  { name: "Orange Park", href: "/roofing-orange-park-fl", title: "Roofing Orange Park FL" },
  { name: "Fernandina Beach", href: "/roofing-fernandina-beach-fl", title: "Roofing Fernandina Beach FL" },
  { name: "Riverside", href: "/roofing-riverside-fl", title: "Roofing Riverside Jacksonville FL" },
  { name: "San Marco", href: "/roofing-san-marco-fl", title: "Roofing San Marco Jacksonville FL" },
  { name: "Mandarin", href: "/roofing-mandarin-fl", title: "Roofing Mandarin Jacksonville FL" },
  { name: "Southside", href: "/roofing-southside-jax-fl", title: "Roofing Southside Jacksonville FL" },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : ''}`}>
        {/* Top Bar */}
        <div className="bg-secondary text-white py-2 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm font-medium">
            <a href="https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing" id="cta-header-calculator" target="_blank" rel="noopener noreferrer" title="Calculate Your Roof Cost Online" className="hover:text-primary transition-colors">Calculate Your Roof Costs Directly &rsaquo;</a>
            <a href="tel:+19046065313" id="cta-header-storm-call" title="Call Gimo's Roofing for Storm Emergency Services" className="hover:text-primary transition-colors">Storm Emergency Services &rsaquo;</a>
            <Link href="/roof-financing-florida" id="cta-header-financing" title="Roof Financing Florida" className="hover:text-primary transition-colors">We Offer Financing &rsaquo;</Link>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className={`bg-white shadow-md transition-all duration-300 ${scrolled ? 'py-2' : ''}`}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-20">
              {/* Logo */}
              <Link href="/" title="Gimo's Roofing - Jacksonville FL Roofing Company" className="flex items-center">
                <Image
                  src="/gimos-roofing-logo.webp"
                  alt="Gimo's Roofing - Jacksonville FL Roofing Company"
                  title="Gimo's Roofing - Jacksonville FL Roofing Company"
                  width={200}
                  height={56}
                  className="h-14 w-auto"
                  priority
                />
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-1">
                {navLinks.map((link) => (
                  <div key={link.name} className="relative group">
                    <Link
                      href={link.href}
                      title={link.title}
                      className="px-2 xl:px-3 py-2 text-gray-700 hover:text-primary font-medium transition-colors flex items-center gap-1 whitespace-nowrap"
                    >
                      {link.name}
                      {link.hasDropdown && (
                        <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                    </Link>
                    {link.hasDropdown && link.name === "Services" && (
                      <div className="absolute top-full left-0 w-[560px] bg-white shadow-xl rounded-lg py-4 px-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 grid grid-cols-2 gap-x-6">
                        <div>
                          <div className="px-2 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Roofing</div>
                          {roofingLinks.map((service) => (
                            <Link key={service.name} href={service.href} title={service.title} className="block px-2 py-2 rounded text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors">{service.name}</Link>
                          ))}
                        </div>
                        <div>
                          <div className="px-2 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Gutters</div>
                          {gutterLinks.map((service) => (
                            <Link key={service.name} href={service.href} title={service.title} className="block px-2 py-2 rounded text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors">{service.name}</Link>
                          ))}
                          <div className="border-t border-gray-100 my-2"></div>
                          <div className="px-2 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Siding</div>
                          {sidingLinks.map((service) => (
                            <Link key={service.name} href={service.href} title={service.title} className="block px-2 py-2 rounded text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors">{service.name}</Link>
                          ))}
                        </div>
                      </div>
                    )}
                    {link.hasDropdown && link.name === "Service Areas" && (
                      <div className="absolute top-full left-0 w-56 bg-white shadow-xl rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 max-h-[70vh] overflow-y-auto">
                        {locationLinks.map((loc) => (
                          <Link key={loc.name} href={loc.href} title={loc.title} className="block px-4 py-2 text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors">{loc.name}</Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="hidden lg:flex items-center gap-2 xl:gap-3">
                <Link
                  href="/search"
                  title="Search Gimo's Roofing"
                  aria-label="Search"
                  className="p-2 text-gray-500 hover:text-primary transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M17 10.5A6.5 6.5 0 114 10.5a6.5 6.5 0 0113 0z" />
                  </svg>
                </Link>
                <a href="tel:+19046065313" id="cta-header-call" title="Call Gimo's Roofing Jacksonville" aria-label="Call (904) 606-5313" className="flex items-center gap-2 font-bold text-secondary whitespace-nowrap">
                  <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </span>
                  <span className="hidden xl:inline text-lg">(904) 606-5313</span>
                </a>
                <a
                  href="https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Get a Free Roofing Estimate Online"
                  className="btn btn-primary !px-5 whitespace-nowrap"
                >
                  Free Estimate
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 text-gray-700 hover:text-primary"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {!mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden ${mobileMenuOpen ? '' : 'hidden'} bg-white border-t`}>
            <div className="px-4 py-2">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.hasDropdown ? (
                    <button
                      type="button"
                      className="w-full flex items-center justify-between py-3 text-gray-700 hover:text-primary font-medium border-b border-gray-100"
                      onClick={() => setMobileExpanded(mobileExpanded === link.name ? null : link.name)}
                      aria-expanded={mobileExpanded === link.name}
                    >
                      {link.name}
                      <svg className={`w-4 h-4 transition-transform ${mobileExpanded === link.name ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      title={link.title}
                      className="block py-3 text-gray-700 hover:text-primary font-medium border-b border-gray-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                  {link.hasDropdown && link.name === "Services" && mobileExpanded === "Services" && (
                    <div className="pl-4 pb-2">
                      <div className="py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Roofing</div>
                      {roofingLinks.map((service) => (
                        <Link key={service.name} href={service.href} title={service.title} className="block py-2 text-gray-600 hover:text-primary text-sm" onClick={() => setMobileMenuOpen(false)}>{service.name}</Link>
                      ))}
                      <div className="py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider mt-2">Gutters</div>
                      {gutterLinks.map((service) => (
                        <Link key={service.name} href={service.href} title={service.title} className="block py-2 text-gray-600 hover:text-primary text-sm" onClick={() => setMobileMenuOpen(false)}>{service.name}</Link>
                      ))}
                      <div className="py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider mt-2">Siding</div>
                      {sidingLinks.map((service) => (
                        <Link key={service.name} href={service.href} title={service.title} className="block py-2 text-gray-600 hover:text-primary text-sm" onClick={() => setMobileMenuOpen(false)}>{service.name}</Link>
                      ))}
                    </div>
                  )}
                  {link.hasDropdown && link.name === "Service Areas" && mobileExpanded === "Service Areas" && (
                    <div className="pl-4 pb-2 max-h-64 overflow-y-auto">
                      {locationLinks.map((loc) => (
                        <Link key={loc.name} href={loc.href} title={loc.title} className="block py-2 text-gray-600 hover:text-primary text-sm" onClick={() => setMobileMenuOpen(false)}>{loc.name}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="py-4">
                <a
                  href="https://app.roofr.com/instant-estimator/4db598a1-7ca9-4594-a916-031741fecbfc/GimosRoofing"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Get a Free Roofing Estimate Online"
                  className="btn btn-primary w-full justify-center"
                >
                  Free Estimate
                </a>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-0 md:h-28"></div>

      {/* Mobile Emergency Call Button */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-gradient-to-t from-secondary to-secondary/95 p-3 shadow-lg">
        <a
          href="tel:+19046065313"
          id="cta-sticky-call"
          title="Call Gimo's Roofing Jacksonville"
          className="flex items-center justify-center gap-3 w-full bg-primary text-secondary font-bold py-4 px-6 rounded-xl text-lg active:scale-95 transition-transform"
          style={{ minHeight: '56px' }}
        >
          <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>Call Now - (904) 606-5313</span>
        </a>
        <p className="text-center text-white/70 text-xs mt-2">24/7 Emergency Storm Response</p>
      </div>
    </>
  )
}
