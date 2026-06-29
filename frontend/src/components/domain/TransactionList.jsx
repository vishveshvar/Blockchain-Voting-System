import { StatusBadge } from '../common/StatusBadge.jsx'
import { formatDateTime, truncateHash } from '../../utils/formatters.js'

export function TransactionList({ transactions }) {
  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-sm font-bold text-slate-950 dark:text-white">{truncateHash(transaction.hash)}</p>
              <p className="mt-1 text-xs text-slate-500">{transaction.action} · Block #{transaction.block} · {formatDateTime(transaction.timestamp)}</p>
            </div>
            <StatusBadge status={transaction.status} />
          </div>
        </div>
      ))}
    </div>
  )
}
