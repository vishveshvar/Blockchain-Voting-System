import { formatDateTime } from '../../utils/formatters.js'

export function ActivityFeed({ items }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="flex gap-3">
          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{item.event}</p>
            <p className="text-xs text-slate-500">{item.actor} · {formatDateTime(item.timestamp)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
