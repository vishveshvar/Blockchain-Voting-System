import { Activity, Blocks, CheckCircle2, Users, Vote } from 'lucide-react'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { StatsCard } from '../../components/common/StatsCard.jsx'
import { StatusBadge } from '../../components/common/StatusBadge.jsx'
import { ActivityFeed } from '../../components/domain/ActivityFeed.jsx'
import { TransactionList } from '../../components/domain/TransactionList.jsx'
import { auditLogs, transactions } from '../../data/mockData.js'
import { useElection } from '../../hooks/useElection.js'
import { formatNumber } from '../../utils/formatters.js'

export default function AdminDashboard() {
  const { candidates, activeElection } = useElection()

  return (
    <>
      <PageHeader title="Admin Dashboard" description="Monitor live election operations, turnout, candidate data, voter approvals, and blockchain finality." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard label="Total voters" value={formatNumber(activeElection?.eligibleVoters || 0)} change="+12.4%" icon={Users} />
        <StatsCard label="Candidates" value={candidates.length} icon={Vote} tone="teal" />
        <StatsCard label="Votes cast" value={formatNumber(activeElection?.totalVotes || 0)} change="+8.2%" icon={CheckCircle2} tone="green" />
        <StatsCard label="Chain status" value="Finalizing" icon={Blocks} tone="amber" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader title="Election analytics" description="Turnout, confirmation speed, and chain health overview." action={<StatusBadge status={activeElection?.status || 'pending'} />} />
          <div className="grid gap-4 sm:grid-cols-3">
            {['Turnout', 'Confirmation rate', 'Node uptime'].map((label, index) => (
              <div key={label} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-sm font-semibold text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-bold">{[`${activeElection?.turnout || 0}%`, '99.97%', '99.99%'][index]}</p>
                <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${[activeElection?.turnout || 0, 97, 99][index]}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 h-64 rounded-lg border border-dashed border-slate-300 bg-[linear-gradient(180deg,rgba(37,99,235,.12),rgba(20,184,166,.08))] p-5 dark:border-slate-700">
            <div className="flex h-full items-end gap-3">
              {[42, 64, 51, 78, 88, 72, 91, 84].map((height, index) => (
                <div key={index} className="flex flex-1 items-end rounded-t-lg bg-primary/15">
                  <div className="w-full rounded-t-lg bg-primary" style={{ height: `${height}%` }} />
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Activity feed" description="Latest administrative and system events." action={<Activity className="h-5 w-5 text-primary" />} />
          <ActivityFeed items={auditLogs} />
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Latest blockchain transactions" description="Most recent ledger events from election workflows." />
        <TransactionList transactions={transactions.slice(0, 3)} />
      </Card>
    </>
  )
}
