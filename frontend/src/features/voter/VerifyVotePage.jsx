import { ShieldCheck } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { Input } from '../../components/common/FormFields.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { voteService } from '../../services/voteService.js'

export default function VerifyVotePage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ defaultValues: { receipt: 'BV-2026-9FD2-118A' } })

  async function onSubmit({ receipt }) {
    const response = await voteService.verifyVote(receipt)
    if (response.data.valid) {
      toast.success(`Vote verified with ${response.data.confirmations} confirmations`)
    } else {
      toast.error('Receipt not found')
    }
  }

  return (
    <>
      <PageHeader title="Verify Vote" description="Enter a receipt to confirm the vote was included in the blockchain-backed ledger." />
      <Card className="mx-auto max-w-2xl">
        <CardHeader title="Receipt verification" description="The fake verifier accepts receipts that start with BV-." action={<ShieldCheck className="h-5 w-5 text-primary" />} />
        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Vote receipt" error={errors.receipt} {...register('receipt', { required: 'Receipt is required' })} />
          <Button type="submit" loading={isSubmitting}>Verify receipt</Button>
        </form>
      </Card>
    </>
  )
}
