import { cn } from '../../utils/cn.js'

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={cn(
            'rounded-md px-3 py-2 text-sm font-semibold transition',
            active === tab.value ? 'bg-primary text-white' : 'text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white',
          )}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
