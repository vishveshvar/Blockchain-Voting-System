import { CalendarPlus, Clock, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { DataTable } from '../../components/common/DataTable.jsx'
import { Input, Select } from '../../components/common/FormFields.jsx'
import { Modal } from '../../components/common/Modal.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { StatusBadge } from '../../components/common/StatusBadge.jsx'
import { Tabs } from '../../components/common/Tabs.jsx'
import { useDisclosure } from '../../hooks/useDisclosure.js'
import { useElection } from '../../hooks/useElection.js'
import { formatDate } from '../../utils/formatters.js'

export default function ElectionManagement() {
  const { elections, createElection } = useElection()
  const [tab, setTab] = useState('active')
  const modal = useDisclosure()
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  const filtered = useMemo(() => elections.filter((election) => election.status === tab), [elections, tab])

  async function onSubmit(values) {
    await createElection({ ...values, eligibleVoters: Number(values.eligibleVoters), totalVotes: 0, turnout: 0, candidates: [] })
    reset()
    modal.close()
  }

  const columns = [
    { key: 'title', header: 'Election', render: (row) => <div><p className="font-bold">{row.title}</p><p className="text-xs text-slate-500">{row.blockchainNetwork}</p></div> },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { key: 'startsAt', header: 'Starts', render: (row) => formatDate(row.startsAt) },
    { key: 'endsAt', header: 'Ends', render: (row) => formatDate(row.endsAt) },
    { key: 'turnout', header: 'Turnout', render: (row) => `${row.turnout}%` },
  ]

  return (
    <>
      <PageHeader title="Election Management" description="Create elections, schedule windows, monitor active elections, and archive ended elections." action={<Button icon={Plus} onClick={modal.open}>Create Election</Button>} />
      <Card>
        <CardHeader title="Election lifecycle" description="Switch between active, scheduled, and ended elections." action={<Tabs active={tab} onChange={setTab} tabs={[{ label: 'Active', value: 'active' }, { label: 'Scheduled', value: 'scheduled' }, { label: 'Ended', value: 'ended' }]} />} />
        <DataTable columns={columns} data={filtered} />
      </Card>
      <Card className="mt-6">
        <CardHeader title="Schedule controls" description="Operational checkpoints for publication, voting window, and result finalization." action={<Clock className="h-5 w-5 text-primary" />} />
        <div className="grid gap-4 md:grid-cols-3">
          {['Candidate nomination closes', 'Voting opens automatically', 'Result audit starts'].map((item, index) => (
            <div key={item} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70">
              <CalendarPlus className="h-5 w-5 text-primary" />
              <p className="mt-3 font-bold">{item}</p>
              <p className="mt-1 text-sm text-slate-500">{['Jun 28, 2026', 'Jul 08, 2026', 'Jul 13, 2026'][index]}</p>
            </div>
          ))}
        </div>
      </Card>

      <Modal isOpen={modal.isOpen} onClose={modal.close} title="Create Election">
        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Election title" error={errors.title} {...register('title', { required: 'Title is required' })} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Start date" type="datetime-local" error={errors.startsAt} {...register('startsAt', { required: 'Start date is required' })} />
            <Input label="End date" type="datetime-local" error={errors.endsAt} {...register('endsAt', { required: 'End date is required' })} />
            <Input label="Eligible voters" type="number" {...register('eligibleVoters')} />
            <Select label="Blockchain network" {...register('blockchainNetwork')}><option>Polygon zkEVM Testnet</option><option>Ethereum Sepolia</option></Select>
          </div>
          <div className="flex justify-end gap-2"><Button variant="outline" onClick={modal.close}>Cancel</Button><Button type="submit" loading={isSubmitting}>Schedule election</Button></div>
        </form>
      </Modal>
    </>
  )
}
