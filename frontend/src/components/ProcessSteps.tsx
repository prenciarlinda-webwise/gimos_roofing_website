import { ReactNode } from 'react'

/** Numbered navy step cards. */
export default function ProcessSteps({ steps }: { steps: { title: string; text: ReactNode }[] }) {
  return (
    <ol className={`mt-10 grid sm:grid-cols-2 gap-5 ${steps.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
      {steps.map((step, i) => (
        <li key={step.title} className="bg-secondary text-white p-6 flex sm:flex-col items-center sm:text-center gap-5">
          <span className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary text-secondary text-3xl font-bold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
          <div>
            <h3 className="text-lg font-bold mb-1">{step.title}</h3>
            <div className="text-sm text-gray-300">{step.text}</div>
          </div>
        </li>
      ))}
    </ol>
  )
}
