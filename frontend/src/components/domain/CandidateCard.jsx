import { FileText, Vote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../common/Button.jsx'
import { Card } from '../common/Card.jsx'

export function CandidateCard({ candidate, compact = false }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg text-xl font-extrabold text-white" style={{ backgroundColor: candidate.color }}>
          {candidate.photo}
        </div>
        <div>
          <div className="inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{candidate.partyLogo}</div>
          <h3 className="mt-2 text-lg font-bold text-slate-950 dark:text-white">{candidate.name}</h3>
          <p className="text-sm font-semibold text-primary">{candidate.party}</p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{candidate.description}</p>
      {!compact ? (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to={`/voter/candidates/${candidate.id}`}><Button variant="outline" icon={FileText}>Manifesto</Button></Link>
          <Link to={`/voter/vote/${candidate.id}`}><Button icon={Vote}>Vote</Button></Link>
        </div>
      ) : null}
    </Card>
  )
}
