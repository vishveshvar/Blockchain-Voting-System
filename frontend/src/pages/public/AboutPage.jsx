import { Building2, Globe2, Landmark, Shield } from 'lucide-react'
import { Card } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'

const values = [
  { title: 'Privacy by design', icon: Shield, text: 'Voting identity and ballot proof are separated throughout the interface.' },
  { title: 'Institution-ready', icon: Landmark, text: 'Administrator workflows cover voter approvals, audit logs, and election lifecycle controls.' },
  { title: 'Open verification', icon: Globe2, text: 'Receipts, hashes, and transaction pages make election data independently reviewable.' },
  { title: 'Backend friendly', icon: Building2, text: 'Every async interaction flows through a replaceable service layer.' },
]

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader eyebrow="About BlockVote" title="A modern voting frontend designed for credible digital elections" description="BlockVote is structured as a production frontend for election commissions, civic technology teams, and organizations that need secure voting workflows with auditable blockchain receipts." />
      <div className="grid gap-5 md:grid-cols-2">
        {values.map((value) => (
          <Card key={value.title}>
            <value.icon className="h-8 w-8 text-primary" />
            <h2 className="mt-4 text-xl font-bold">{value.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{value.text}</p>
          </Card>
        ))}
      </div>
    </main>
  )
}
