import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './Button.jsx'

export function Pagination({ page = 1, totalPages = 1, onPageChange }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
      <span>Page {page} of {totalPages}</span>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" icon={ChevronLeft} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Prev</Button>
        <Button variant="outline" size="sm" icon={ChevronRight} disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Next</Button>
      </div>
    </div>
  )
}
