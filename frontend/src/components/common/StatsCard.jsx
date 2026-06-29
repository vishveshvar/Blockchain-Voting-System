import { ArrowUpRight } from 'lucide-react'
import { Card } from './Card.jsx'

export function StatsCard({ label, value, change, icon: Icon, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue-50 text-primary dark:bg-blue-950/40 dark:text-blue-300',
    teal: 'bg-teal-50 text-accent dark:bg-teal-950/40 dark:text-teal-300',
    green: 'bg-emerald-50 text-success dark:bg-emerald-950/40 dark:text-emerald-300',
    amber: 'bg-amber-50 text-warning dark:bg-amber-950/40 dark:text-amber-300',
  }

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
        {change ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            <ArrowUpRight className="h-3.5 w-3.5" />
            {change}
          </span>
        ) : null}
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">{value}</p>
    </Card>
  )
}
