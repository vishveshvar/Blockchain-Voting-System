import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.question || item.title} className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <button
            className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-bold text-slate-950 dark:text-white"
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
          >
            {item.question || item.title}
            <ChevronDown className={`h-4 w-4 transition ${openIndex === index ? 'rotate-180' : ''}`} />
          </button>
          {openIndex === index ? <p className="px-5 pb-5 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.answer || item.description}</p> : null}
        </div>
      ))}
    </div>
  )
}
