import { ReactNode } from 'react'

interface AnswerTableProps {
  heading: string
  intro?: ReactNode
  columns: string[]
  rows: ReactNode[][]
  note?: ReactNode
  id?: string
  className?: string
}

/** Server-rendered price and scope table. Scrolls sideways on narrow screens. */
export default function AnswerTable({ heading, intro, columns, rows, note, id, className = 'bg-white' }: AnswerTableProps) {
  return (
    <section className={`py-14 ${className}`} id={id}>
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="section-title mb-3">{heading}</h2>
        {intro && <p className="text-gray-600 mb-6 max-w-3xl">{intro}</p>}
        <div className="overflow-x-auto border-t-4 border-primary shadow-sm" tabIndex={0} role="region" aria-label={heading}>
          <table className="w-full min-w-[34rem] text-sm md:text-base text-left bg-white">
            <caption className="sr-only">{heading}</caption>
            <thead className="bg-secondary text-white">
              <tr>{columns.map((c) => <th key={c} scope="col" className="p-3 md:p-4 font-bold">{c}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rows.map((row, i) => (
                <tr key={i} className="align-top">
                  {row.map((cell, j) => j === 0
                    ? <th key={j} scope="row" className="p-3 md:p-4 font-semibold text-secondary">{cell}</th>
                    : <td key={j} className="p-3 md:p-4 text-gray-700">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && <p className="text-sm text-gray-600 mt-4">{note}</p>}
      </div>
    </section>
  )
}
