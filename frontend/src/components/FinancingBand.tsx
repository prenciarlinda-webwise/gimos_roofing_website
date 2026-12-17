import Link from 'next/link'

const financingUrl = 'https://application.enerbank.com/#/link?spnum=8007747598&cid=118584&promo=DEL2625&loamt='

interface FinancingBandProps {
  heading: string
  /** What can be financed, e.g. "roof repairs" */
  covers: string
  applyId: string
}

/** Wording is deliberately limited: payment amounts, rates, terms and promotional offers
    may only appear with the lender's disclosure (see lib/financing.ts). */
export default function FinancingBand({ heading, covers, applyId }: FinancingBandProps) {
  return (
    <section className="bg-secondary text-white border-t-8 border-primary" id="financing">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-[auto_1fr_auto] gap-8 items-center text-center md:text-left">
        <svg viewBox="0 0 120 84" className="w-32 mx-auto" fill="none" aria-hidden="true">
          <path d="M6 46 60 8l54 38" stroke="#dab627" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M24 46v32h72V46" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
          <path d="M68 46c-2-4-14-5-15 1-1 8 16 4 15 12-1 6-13 5-16 0M60 37v34" stroke="#dab627" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div>
          <h2 className="text-2xl md:text-4xl font-bold mb-2">{heading}</h2>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl">Financing is available on approved credit for {covers}. <Link href="/roof-financing-florida" title="Roof Financing in Florida" className="text-primary font-semibold underline">See how financing works</Link>.</p>
        </div>
        <a href={financingUrl} id={applyId} target="_blank" rel="noopener" title="Apply for Roofing Financing" className="btn-notch bg-primary text-secondary hover:bg-primary-light">Apply for Financing</a>
      </div>
    </section>
  )
}
