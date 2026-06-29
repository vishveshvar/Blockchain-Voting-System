import { UploadCloud } from 'lucide-react'
import { cn } from '../../utils/cn.js'

const inputClass =
  'focus-ring w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'

function FieldShell({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      {children}
      {error ? <span className="mt-1.5 block text-xs font-medium text-danger">{error.message || error}</span> : null}
    </label>
  )
}

export function Input({ label, error, className, ...props }) {
  return (
    <FieldShell label={label} error={error}>
      <input className={cn(inputClass, className)} {...props} />
    </FieldShell>
  )
}

export function Select({ label, error, children, className, ...props }) {
  return (
    <FieldShell label={label} error={error}>
      <select className={cn(inputClass, className)} {...props}>
        {children}
      </select>
    </FieldShell>
  )
}

export function TextArea({ label, error, className, rows = 4, ...props }) {
  return (
    <FieldShell label={label} error={error}>
      <textarea rows={rows} className={cn(inputClass, 'resize-none', className)} {...props} />
    </FieldShell>
  )
}

export function FileUpload({ label = 'Upload file', helper = 'PNG, JPG, PDF up to 10MB' }) {
  return (
    <label className="focus-within:ring-primary flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition hover:border-primary dark:border-slate-700 dark:bg-slate-900/70">
      <UploadCloud className="mb-2 h-7 w-7 text-primary" />
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</span>
      <span className="text-xs text-slate-500 dark:text-slate-400">{helper}</span>
      <input type="file" className="sr-only" />
    </label>
  )
}
