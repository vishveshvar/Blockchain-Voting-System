import { CheckCircle2, Clock, Wallet, Vote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { StatsCard } from '../../components/common/StatsCard.jsx'
import { StatusBadge } from '../../components/common/StatusBadge.jsx'
import { CandidateCard } from '../../components/domain/CandidateCard.jsx'
import { voteHistory } from '../../data/mockData.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useElection } from '../../hooks/useElection.js'
import { formatDate, truncateHash } from '../../utils/formatters.js'

export default function VoterDashboard() {
  const { user } = useAuth()
  const { activeElection, candidates } = useElection()

  return (
    <>
      <PageHeader title={`Welcome, ${user?.name || 'Voter'}`} description="Review your wallet status, active election, candidate list, and recent activity before casting your encrypted vote." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard label="Wallet status" value="Connected" icon={Wallet} tone="green" />
        <StatsCard label="Election status" value={activeElection?.status || 'Pending'} icon={Vote} />
        <StatsCard label="Vote status" value="Not cast" icon={Clock} tone="amber" />
        <StatsCard label="Receipts" value={voteHistory.length} icon={CheckCircle2} tone="teal" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardHeader title="Active election" description={activeElection?.title} action={<StatusBadge status={activeElection?.status || 'pending'} />} />
          <div className="space-y-3 text-sm">
            <p className="flex justify-between"><span className="text-slate-500">Voting closes</span><strong>{formatDate(activeElection?.endsAt || Date.now())}</strong></p>
            <p className="flex justify-between"><span className="text-slate-500">Network</span><strong>{activeElection?.blockchainNetwork}</strong></p>
            <p className="flex justify-between"><span className="text-slate-500">Wallet</span><strong className="font-mono">{truncateHash(user?.walletAddress)}</strong></p>
          </div>
          <Link to="/voter/elections" className="mt-5 inline-block"><Button>View election</Button></Link>
        </Card>
        <Card>
          <CardHeader title="Candidate preview" description="Review profiles before voting." />
          <div className="grid gap-4 md:grid-cols-2">
            {candidates.slice(0, 2).map((candidate) => <CandidateCard key={candidate.id} candidate={candidate} compact />)}
          </div>
        </Card>
      </div>
    </>
  )
}
