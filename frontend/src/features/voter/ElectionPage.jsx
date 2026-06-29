import { CalendarDays } from 'lucide-react'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { StatusBadge } from '../../components/common/StatusBadge.jsx'
import { CandidateCard } from '../../components/domain/CandidateCard.jsx'
import { useElection } from '../../hooks/useElection.js'
import { formatDate } from '../../utils/formatters.js'

export default function ElectionPage() {
  const { activeElection, candidates } = useElection()

  return (
    <>
      <PageHeader title="Election Page" description="Review election timing, chain network, candidate profiles, and ballot eligibility." />
      <Card className="mb-6">
        <CardHeader title={activeElection?.title} description="Your current eligible election." action={<StatusBadge status={activeElection?.status || 'pending'} />} />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70"><CalendarDays className="h-5 w-5 text-primary" /><p className="mt-2 text-sm text-slate-500">Starts</p><p className="font-bold">{formatDate(activeElection?.startsAt || Date.now())}</p></div>
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70"><CalendarDays className="h-5 w-5 text-primary" /><p className="mt-2 text-sm text-slate-500">Ends</p><p className="font-bold">{formatDate(activeElection?.endsAt || Date.now())}</p></div>
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70"><p className="text-sm text-slate-500">Network</p><p className="mt-2 font-bold">{activeElection?.blockchainNetwork}</p></div>
        </div>
      </Card>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {candidates.map((candidate) => <CandidateCard key={candidate.id} candidate={candidate} />)}
      </div>
    </>
  )
}
