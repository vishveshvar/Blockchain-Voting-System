import { LockKeyhole, Vote } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { useElection } from '../../hooks/useElection.js'
import { voteService } from '../../services/voteService.js'

export default function VotingPage() {
  const { candidateId } = useParams()
  const { candidates, activeElection } = useElection()
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const candidate = candidates.find((item) => item.id === candidateId) || candidates[0]

 async function castVote() {
  try {
    setSubmitting(true);

    const response = await voteService.castVote({
      candidateId: candidate.id,
      electionId: activeElection?.id,
    });

    navigate("/voter/vote-success", {
      state: response.data,
    });

  } catch (error) {
    alert(error.message);
  } finally {
    setSubmitting(false);
  }
}
  return (
    <>
      <PageHeader title="Voting Page" description="Confirm your selected candidate. The demo flow returns a mock blockchain receipt." />
      <Card className="mx-auto max-w-2xl">
        <CardHeader title="Encrypted ballot confirmation" description="Once submitted, a production backend would write a vote commitment and return the transaction receipt." />
        <div className="rounded-lg bg-slate-50 p-5 dark:bg-slate-800/70">
          <p className="text-sm text-slate-500">Selected candidate</p>
          <h2 className="mt-1 text-2xl font-bold">{candidate?.name}</h2>
          <p className="mt-1 text-primary">{candidate?.party}</p>
        </div>
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-800 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
          <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0" />
          Your vote is modeled as encrypted and final. Review carefully before submitting.
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <Link to="/voter/elections"><Button variant="outline">Cancel</Button></Link>
          <Button icon={Vote} loading={submitting} onClick={castVote}>Cast vote</Button>
        </div>
      </Card>
    </>
  )
}
