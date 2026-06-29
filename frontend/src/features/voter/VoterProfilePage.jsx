import { Save } from 'lucide-react'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { Input, Select } from '../../components/common/FormFields.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { useAuth } from '../../hooks/useAuth.js'

export default function VoterProfilePage() {
  const { user } = useAuth()

  return (
    <>
      <PageHeader title="Voter Profile" description="Manage identity details, constituency assignment, wallet address, and notification preferences." />
      <Card>
        <CardHeader title="Verified identity" description="Profile fields are ready for backend profile APIs." />
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Full name" defaultValue={user?.name} />
          <Input label="Email" defaultValue={user?.email} />
          <Input label="Wallet address" defaultValue={user?.walletAddress} />
          <Select label="Constituency" defaultValue={user?.constituency}><option>North District</option><option>East District</option><option>South District</option></Select>
        </div>
        <Button className="mt-5" icon={Save}>Save profile</Button>
      </Card>
    </>
  )
}
