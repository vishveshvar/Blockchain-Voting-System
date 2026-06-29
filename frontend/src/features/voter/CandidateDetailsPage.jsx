import { ArrowLeft, Vote } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { useElection } from '../../hooks/useElection.js'

export default function CandidateDetailsPage() {
  const { candidateId } = useParams()
  const { candidates } = useElection()
  const candidate = candidates.find((item) => item.id === candidateId) || candidates[0]

  return (
    <>
      <PageHeader title={candidate?.name} description={candidate?.description} action={<Link to="/voter/elections"><Button variant="outline" icon={ArrowLeft}>Back</Button></Link>} />
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <div className="flex h-32 w-32 items-center justify-center rounded-lg text-4xl font-extrabold text-white" style={{ backgroundColor: candidate?.color }}>{candidate?.photo}</div>
          <h2 className="mt-5 text-2xl font-bold">{candidate?.party}</h2>
          <p className="mt-2 text-sm text-slate-500">{candidate?.region}</p>
          <Link to={`/voter/vote/${candidate?.id}`} className="mt-6 inline-block"><Button icon={Vote}>Vote for candidate</Button></Link>
        </Card>
        <Card>
          <CardHeader title="Manifesto" description="Campaign commitments and public priorities." />
          <div className="grid gap-3">
            {candidate?.manifesto?.map((item) => <div key={item} className="rounded-lg bg-slate-50 p-4 font-semibold dark:bg-slate-800/70">{item}</div>)}
          </div>
        </Card>
      </div>
    </>
  )
}
