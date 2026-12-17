'use client'

import { useState, FormEvent } from 'react'

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

const WHATSAPP_NUMBER = '19046976093'
const DISPLAY_PHONE = '(904) 606-5313'

interface HeroQuoteFormProps {
  /** City/service-area name shown as the form heading and pre-filled into the City field, e.g. "Jacksonville" */
  location: string
  /** Optional heading override; defaults to `Get a Free Quote in {location}` */
  heading?: string
  /** 'dark' drops the white card so the form can sit on a navy panel */
  tone?: 'light' | 'dark'
  /** Option value to preselect in the service field, e.g. "Roofing - Repair" */
  service?: string
}

export default function HeroQuoteForm({ location, heading, tone = 'light', service = '' }: HeroQuoteFormProps) {
  const dark = tone === 'dark'
  const compactField = 'w-full min-w-0 px-3 py-3 text-base md:text-sm text-gray-900 placeholder-gray-500 bg-white border border-gray-300 focus:ring-2 focus:ring-primary focus:outline-none'
  const serviceOptions = (
    <>
      <option value="Roofing - Replacement">Roof Replacement</option>
      <option value="Roofing - Repair">Roof Repair</option>
      <option value="Roofing - Emergency">Emergency Roof Repair</option>
      <option value="Roofing - New Construction">New Construction Roofing</option>
      <option value="Roofing - Commercial">Commercial Roofing</option>
      <option value="Roofing - Metal">Metal Roofing</option>
      <option value="Roofing - Inspection">Roof Inspection</option>
      <option value="Roofing - Waterproofing">Roof Waterproofing</option>
      <option value="Gutters">Gutters</option>
      <option value="Chimney">Chimney Repair</option>
      <option value="Skylight">Skylights</option>
      <option value="Siding - Installation">Siding Installation</option>
      <option value="Siding - Repair">Siding Repair</option>
      <option value="Other">Other</option>
    </>
  )
  const labelClass = `block text-xs font-medium mb-1 ${dark ? 'text-gray-200' : 'text-gray-700'}`
  const [started, setStarted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: location,
    service,
    message: '',
  })

  const trackStart = () => {
    if (started) return
    setStarted(true)
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({ event: 'whatsapp_form_start', form_type: 'hero_quote_form', location })
      window.dataLayer.push({ event: 'form_start', form_type: 'hero_quote_form', location })
    }
  }

  const trackInvalid = (e: FormEvent) => {
    if (typeof window !== 'undefined' && window.dataLayer) {
      const el = e.target as HTMLInputElement
      window.dataLayer.push({ event: 'form_error', form_type: 'hero_quote_form', field: el.getAttribute('aria-label') || el.placeholder || el.type })
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const message = `Hi Gimo's Roofing! I'm interested in getting a free quote.

Name: ${formData.name}
Phone: ${formData.phone}
City: ${formData.city}
Service: ${formData.service}
Details: ${formData.message || 'N/A'}

Please let me know about availability and pricing. Thank you!`

    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({
        event: 'whatsapp_form_submit',
        form_type: 'hero_quote_form',
        service_type: formData.service,
        location: formData.city,
      })
      window.dataLayer.push({ event: 'form_submit_success', form_type: 'hero_quote_form', service_type: formData.service, location: formData.city })
    }

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <div className={dark ? 'p-6 sm:p-8' : 'bg-white rounded-2xl shadow-xl p-6 sm:p-7'}>
      <h2 className={`font-bold mb-1 ${dark ? 'text-2xl text-white' : 'text-lg text-secondary'}`}>{heading || `Get a Free Quote in ${location}`}</h2>
      <p className={`text-sm mb-5 ${dark ? 'text-gray-300' : 'text-gray-500'}`}>We&apos;ll reach out on WhatsApp, usually within minutes.</p>
      {dark ? (
        <form onSubmit={handleSubmit} onFocus={trackStart} onInvalidCapture={trackInvalid} className="grid grid-cols-2 gap-3">
          <input type="text" aria-label="Name" placeholder="Name *" autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={compactField} required />
          <input type="tel" aria-label="Phone" placeholder="Phone *" autoComplete="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={compactField} required />
          <input type="text" aria-label="City" placeholder="City *" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} className={compactField} required />
          <select aria-label="Service needed" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className={compactField} required>
            <option value="">Service *</option>
            {serviceOptions}
          </select>
          <textarea aria-label="How can we help? (optional)" placeholder="How can we help?" rows={2} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${compactField} col-span-2 resize-none`} />
          <button type="submit" className="btn-notch col-span-2 bg-primary text-secondary hover:bg-primary-light">Request My Free Quote</button>
        </form>
      ) : (
      <form onSubmit={handleSubmit} onFocus={trackStart} onInvalidCapture={trackInvalid} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your name"
              className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="(904) 555-0100"
              className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>City</label>
          <input
            type="text"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className={labelClass}>What do you need?</label>
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Select one...</option>
            {serviceOptions}
          </select>
        </div>
        <div>
          <label className={labelClass}>How can we help? <span className="font-normal text-gray-400">(optional)</span></label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell us about your roof or project"
            rows={2}
            className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>
        <button type="submit" className="btn btn-primary w-full font-semibold">Request My Free Quote</button>
        <p className={`text-xs text-center ${dark ? 'text-gray-300' : 'text-gray-500'}`}>
          Or call us directly: <a href={`tel:+1${DISPLAY_PHONE.replace(/\D/g, '')}`} className="text-primary font-semibold hover:underline">{DISPLAY_PHONE}</a>
        </p>
      </form>
      )}
    </div>
  )
}
