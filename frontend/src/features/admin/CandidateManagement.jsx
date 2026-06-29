import { Edit, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { ConfirmationDialog } from '../../components/common/ConfirmationDialog.jsx'
import { DataTable } from '../../components/common/DataTable.jsx'
import { Input, Select, TextArea } from '../../components/common/FormFields.jsx'
import { Modal } from '../../components/common/Modal.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { SearchBar } from '../../components/common/SearchBar.jsx'
import { useDisclosure } from '../../hooks/useDisclosure.js'
import { useElection } from '../../hooks/useElection.js'

export default function CandidateManagement() {
  const { candidates, addCandidate, updateCandidate, deleteCandidate } = useElection()
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null)
  const [removing, setRemoving] = useState(null)
  const modal = useDisclosure()
  const dialog = useDisclosure()
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  const filtered = useMemo(
    () => candidates.filter((candidate) => [candidate.name, candidate.party, candidate.region].join(' ').toLowerCase().includes(query.toLowerCase())),
    [candidates, query],
  )

  function openCreate() {
    setEditing(null)
    reset({ name: '', party: '', partyLogo: '', photo: '', region: 'North District', color: '#2563EB', description: '' })
    modal.open()
  }

  function openEdit(candidate) {
    setEditing(candidate)
    reset(candidate)
    modal.open()
  }

  async function onSubmit(values) {
    if (editing) await updateCandidate(editing.id, { ...editing, ...values, manifesto: editing.manifesto || [] })
    else await addCandidate({ ...values, votes: 0, manifesto: ['Transparent governance', 'Digital-first public services'] })
    modal.close()
  }

  const columns = [
    { key: 'name', header: 'Candidate', render: (row) => <div><p className="font-bold">{row.name}</p><p className="text-xs text-slate-500">{row.party}</p></div> },
    { key: 'region', header: 'Region' },
    { key: 'votes', header: 'Votes' },
    { key: 'actions', header: 'Actions', render: (row) => <div className="flex gap-2"><Button variant="outline" size="sm" icon={Edit} onClick={() => openEdit(row)}>Edit</Button><Button variant="danger" size="sm" icon={Trash2} onClick={() => { setRemoving(row); dialog.open() }}>Delete</Button></div> },
  ]

  return (
    <>
      <PageHeader title="Candidate Management" description="Add, edit, remove, and review candidate records for active and scheduled elections." action={<Button icon={Plus} onClick={openCreate}>Add Candidate</Button>} />
      <Card>
        <CardHeader title="Candidate registry" description="Search by name, party, or constituency." action={<div className="w-full sm:w-72"><SearchBar value={query} onChange={setQuery} placeholder="Search candidates" /></div>} />
        <DataTable columns={columns} data={filtered} />
      </Card>

      <Modal isOpen={modal.isOpen} onClose={modal.close} title={editing ? 'Edit Candidate' : 'Add Candidate'}>
        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Name" error={errors.name} {...register('name', { required: 'Name is required' })} />
            <Input label="Party" error={errors.party} {...register('party', { required: 'Party is required' })} />
            <Input label="Party logo text" {...register('partyLogo')} />
            <Input label="Photo initials" {...register('photo')} />
            <Select label="Region" {...register('region')}><option>North District</option><option>East District</option><option>South District</option><option>West District</option></Select>
            <Input label="Color" type="color" {...register('color')} />
          </div>
          <TextArea label="Description" error={errors.description} {...register('description', { required: 'Description is required' })} />
          <div className="flex justify-end gap-2"><Button variant="outline" onClick={modal.close}>Cancel</Button><Button type="submit" loading={isSubmitting}>Save candidate</Button></div>
        </form>
      </Modal>

      <ConfirmationDialog isOpen={dialog.isOpen} onClose={dialog.close} title="Delete candidate" message={`Delete ${removing?.name}? This removes the candidate from the frontend registry.`} onConfirm={() => { deleteCandidate(removing.id); dialog.close() }} confirmLabel="Delete" />
    </>
  )
}
