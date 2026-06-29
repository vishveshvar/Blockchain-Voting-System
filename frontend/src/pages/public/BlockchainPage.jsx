import { Blocks, Eye, FileCheck, Lock } from 'lucide-react'
import { Card } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { Timeline } from '../../components/common/Timeline.jsx'
import { BlockchainIllustration } from '../../components/domain/BlockchainIllustration.jsx'

const principles = [
  { title: 'Eligibility token', description: 'A verified voter receives one election-scoped authorization, preventing duplicate ballots.' },
  { title: 'Private commitment', description: 'The submitted vote is represented as a cryptographic commitment rather than exposed personal data.' },
  { title: 'Transaction receipt', description: 'The voter receives a hash that can be checked against the public ledger.' },
  { title: 'Result reconciliation', description: 'Candidate totals are matched against confirmed transactions for transparent auditability.' },
]

export default function BlockchainPage() {
  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div>
        <PageHeader eyebrow="How blockchain works" title="Transparency without exposing the voter" description="BlockVote treats blockchain as the audit rail: it proves inclusion, ordering, and integrity while the UI preserves voter privacy." />
        <div className="grid gap-4 sm:grid-cols-2">
          {[Blocks, Lock, Eye, FileCheck].map((Icon, index) => (
            <Card key={index} className="p-4">
              <Icon className="h-6 w-6 text-primary" />
              <p className="mt-3 text-sm font-semibold">{['Immutable blocks', 'Encrypted receipt', 'Public verification', 'Audit trail'][index]}</p>
            </Card>
          ))}
        </div>
      </div>
      <div className="space-y-6">
        <BlockchainIllustration />
        <Card>
          <Timeline items={principles} />
        </Card>
      </div>
    </main>
  )
}
