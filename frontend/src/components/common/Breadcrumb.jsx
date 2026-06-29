import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Breadcrumb({ items }) {
  return (
    <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={item.label} className="inline-flex items-center gap-1">
          {item.path ? <Link className="hover:text-primary" to={item.path}>{item.label}</Link> : <span>{item.label}</span>}
          {index < items.length - 1 ? <ChevronRight className="h-4 w-4" /> : null}
        </span>
      ))}
    </nav>
  )
}
