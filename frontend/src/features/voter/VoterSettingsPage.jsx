import { Bell, Lock } from 'lucide-react'
import { Card, CardHeader } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'

export default function VoterSettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Manage voter notifications, privacy controls, wallet reminders, and accessibility preferences." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Notifications" description="Control receipt and election reminders." action={<Bell className="h-5 w-5 text-primary" />} />
          <SettingsList items={['Election opening reminders', 'Vote receipt email', 'Result publication alert', 'Security event notices']} />
        </Card>
        <Card>
          <CardHeader title="Privacy and security" description="Manage session and wallet protections." action={<Lock className="h-5 w-5 text-primary" />} />
          <SettingsList items={['Require OTP before voting', 'Mask wallet address', 'Auto logout after inactivity', 'Allow receipt export']} />
        </Card>
      </div>
    </>
  )
}

function SettingsList({ items }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <label key={item} className="flex items-center justify-between rounded-lg bg-slate-50 p-4 text-sm font-semibold dark:bg-slate-800/70">
          {item}
          <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-slate-300 text-primary" />
        </label>
      ))}
    </div>
  )
}
