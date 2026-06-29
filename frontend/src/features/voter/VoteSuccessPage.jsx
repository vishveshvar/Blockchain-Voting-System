import { CheckCircle2, Copy } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Button } from '../../components/common/Button.jsx'
import { Card } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { truncateHash } from '../../utils/formatters.js'

export default function VoteSuccessPage() {
  const { state } = useLocation()
  const receipt = state?.receipt || 'BV-2026-DEMO-0001'
  const hash = state?.transactionHash || '0xe0f8d9c6b7a5240c8f67113a302964bc4252de8df81f4e7d5b0ec5ab48b7291a'

  return (
    <>
      <PageHeader title="Vote Success" description="Your encrypted vote has been accepted and a blockchain receipt has been generated." />
      <Card className="mx-auto max-w-2xl text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
        <h2 className="mt-4 text-2xl font-bold">Vote recorded</h2>
        <p className="mt-2 text-sm text-slate-500">Keep this receipt to verify your vote inclusion later.</p>
        <div className="mt-6 rounded-lg bg-slate-50 p-4 text-left dark:bg-slate-800/70">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Receipt</p>
          <p className="mt-2 font-mono font-bold">{receipt}</p>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-500">Transaction</p>
          <p className="mt-2 font-mono font-bold">{truncateHash(hash)}</p>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button variant="outline" icon={Copy} onClick={() => { navigator.clipboard?.writeText(receipt); toast.success('Receipt copied') }}>Copy receipt</Button>
          <Link to="/voter/verify"><Button>Verify vote</Button></Link>
        </div>
      </Card>
    </>
  )
}
