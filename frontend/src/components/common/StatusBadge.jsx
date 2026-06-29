import { STATUS_STYLES } from '../../constants/status.js'
import { cn } from '../../utils/cn.js'

export function StatusBadge({ status }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold capitalize ring-1', STATUS_STYLES[status] || STATUS_STYLES.pending)}>
      {status}
    </span>
  )
}
