import { Save } from 'lucide-react'
import { Button } from '../../components/common/Button.jsx'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { Input, Select } from '../../components/common/FormFields.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'

export default function AdminSettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Configure election defaults, notification controls, blockchain network, and security preferences." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Election defaults" description="Baseline settings for new elections." />
          <div className="grid gap-4">
            <Select label="Default network"><option>Polygon zkEVM Testnet</option><option>Ethereum Sepolia</option></Select>
            <Input label="Minimum confirmations" defaultValue="12" />
            <Input label="Voter approval SLA" defaultValue="24 hours" />
            <Button icon={Save}>Save settings</Button>
          </div>
        </Card>
        <Card>
          <CardHeader title="Security policy" description="Operational guardrails for administrative changes." />
          <div className="space-y-4 text-sm">
            {['Require OTP for candidate edits', 'Lock ended elections', 'Notify observers on schedule changes', 'Export daily audit digest'].map((item) => (
              <label key={item} className="flex items-center justify-between rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70">
                <span className="font-semibold">{item}</span>
                <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-slate-300 text-primary" />
              </label>
            ))}
          </div>
        </Card>
      </div>
    </>
  )
}
