import { BarChart3, CheckSquare, Database, Fingerprint, KeyRound, Workflow } from 'lucide-react'
import { Card } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'

const features = [
  ['Voter eligibility workflow', Fingerprint, 'Registration, OTP, wallet state, approval and rejection surfaces are already modeled.'],
  ['Candidate management', CheckSquare, 'Admin tooling supports add, edit, delete, manifesto review, and candidate profile detail.'],
  ['Election lifecycle', Workflow, 'Create, schedule, monitor active elections, and review ended elections through tabbed operations.'],
  ['Blockchain transaction ledger', Database, 'Transaction lists, hash truncation, block metadata, status badges, and verification pages.'],
  ['Role-protected routing', KeyRound, 'Nested admin and voter route groups with guard rails for unauthorized access.'],
  ['Analytics dashboards', BarChart3, 'Turnout cards, activity feeds, result ranking, quick actions, and chart-style visual blocks.'],
]

export default function FeaturesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader eyebrow="Features" title="Enterprise React architecture with complete voting workflows" description="The app is organized around reusable components, domain services, context state, protected routes, and feature modules so backend integration stays focused on API replacement." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, Icon, text]) => (
          <Card key={title}>
            <Icon className="h-8 w-8 text-primary" />
            <h2 className="mt-4 text-lg font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
          </Card>
        ))}
      </div>
    </main>
  )
}
