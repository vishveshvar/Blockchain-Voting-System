export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value)
}

export function formatDate(value, options = {}) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  }).format(new Date(value))
}

export function formatDateTime(value) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

export function truncateHash(hash, lead = 8, tail = 6) {
  if (!hash) return ''
  return `${hash.slice(0, lead)}...${hash.slice(-tail)}`
}

export function percentage(part, total) {
  if (!total) return 0
  return Math.round((part / total) * 100)
}
