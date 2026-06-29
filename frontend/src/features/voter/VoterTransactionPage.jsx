import { useParams } from 'react-router-dom'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { StatusBadge } from '../../components/common/StatusBadge.jsx'
import { transactions } from '../../data/mockData.js'
import { formatDateTime, truncateHash } from '../../utils/formatters.js'

export default function VoterTransactionPage() {
  const { transactionId } = useParams()
  const transaction = transactions.find((item) => item.id === transactionId) || transactions[0]

  return (
    <>
      <PageHeader title="Blockchain Transaction" description="Inspect the transaction receipt associated with your vote history." />
      <Card className="mx-auto max-w-3xl">
        <CardHeader title={transaction.action} description="On-chain confirmation metadata." action={<StatusBadge status={transaction.status} />} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Detail label="Hash" value={truncateHash(transaction.hash, 14, 12)} />
          <Detail label="Block" value={`#${transaction.block}`} />
          <Detail label="Gas" value={transaction.gas} />
          <Detail label="Timestamp" value={formatDateTime(transaction.timestamp)} />
        </div>
      </Card>
    </>
  )
}

function Detail({ label, value }) {
  return <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70"><p className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</p><p className="mt-2 break-all font-mono text-sm font-bold">{value}</p></div>
}
