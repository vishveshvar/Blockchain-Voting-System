import { SlidersHorizontal } from 'lucide-react'

export function FilterBar({ value, onChange, options }) {
  return (
    <label className="relative block">
      <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring h-11 rounded-lg border border-slate-200 bg-white pl-9 pr-8 text-sm dark:border-slate-700 dark:bg-slate-900"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
