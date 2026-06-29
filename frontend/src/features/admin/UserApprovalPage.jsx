import { Check, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { DataTable } from '../../components/common/DataTable.jsx'
import { FilterBar } from '../../components/common/FilterBar.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { SearchBar } from '../../components/common/SearchBar.jsx'
import { StatusBadge } from '../../components/common/StatusBadge.jsx'
import { useUsers } from '../../hooks/useUsers.js'
import { truncateHash } from '../../utils/formatters.js'

export default function UserApprovalPage() {
  const { voters, updateVoterStatus } = useUsers()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const filtered = useMemo(
    () => voters.filter((voter) => (status === 'all' || voter.status === status) && [voter.name, voter.email, voter.constituency].join(' ').toLowerCase().includes(query.toLowerCase())),
    [query, status, voters],
  )

  const columns = [
    { key: 'name', header: 'Voter', render: (row) => <div><p className="font-bold">{row.name}</p><p className="text-xs text-slate-500">{row.email}</p></div> },
    { key: 'wallet', header: 'Wallet', render: (row) => <span className="font-mono text-xs">{truncateHash(row.wallet)}</span> },
    { key: 'constituency', header: 'Constituency' },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { key: 'actions', header: 'Actions', render: (row) => <div className="flex gap-2"><Button size="sm" variant="success" icon={Check} onClick={() => updateVoterStatus(row.id, 'approved')}>Approve</Button><Button size="sm" variant="danger" icon={X} onClick={() => updateVoterStatus(row.id, 'rejected')}>Reject</Button></div> },
  ]

  return (
    <>
      <PageHeader title="Approve Voters" description="Review identity submissions, approve eligible voters, and reject duplicate or invalid records." />
      <Card>
        <CardHeader
          title="Voter approval queue"
          description="Filter by status or search voter details."
          action={<div className="flex flex-col gap-2 sm:flex-row"><SearchBar value={query} onChange={setQuery} placeholder="Search voters" /><FilterBar value={status} onChange={setStatus} options={[{ label: 'All', value: 'all' }, { label: 'Pending', value: 'pending' }, { label: 'Approved', value: 'approved' }, { label: 'Rejected', value: 'rejected' }]} /></div>}
        />
        <DataTable columns={columns} data={filtered} />
      </Card>
    </>
  )
}
