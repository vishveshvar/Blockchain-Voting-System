import { Save } from 'lucide-react'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { Input, Select } from '../../components/common/FormFields.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { useAuth } from '../../hooks/useAuth.js'

export default function AdminProfilePage() {
  const { user } = useAuth()

  return (
    <>
      <PageHeader title="Admin Profile" description="Manage the active administrator identity, notification destination, and wallet signer metadata." />
      <Card>
        <CardHeader title="Profile details" description="Demo values persist through the auth context when backend profile APIs are connected." />
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Full name" defaultValue={user?.name} />
          <Input label="Email" defaultValue={user?.email} />
          <Input label="Wallet address" defaultValue={user?.walletAddress} />
          <Select label="Role"><option>Election administrator</option><option>Observer</option></Select>
        </div>
        <Button className="mt-5" icon={Save}>Save profile</Button>
      </Card>
    </>
  )
}
