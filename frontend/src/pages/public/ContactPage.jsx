import { Mail, MapPin, Phone } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Button } from '../../components/common/Button.jsx'
import { Card } from '../../components/common/Card.jsx'
import { Input, Select, TextArea } from '../../components/common/FormFields.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  async function onSubmit() {
    toast.success('Support request queued')
    reset()
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div>
        <PageHeader eyebrow="Contact" title="Talk to the BlockVote election support team" description="Use this production-style contact form for implementation questions, election onboarding, or security review coordination." />
        <div className="space-y-4">
          {[['Email', 'security@blockvote.io', Mail], ['Phone', '+1 555 018 2026', Phone], ['Office', 'Civic Trust Center, Suite 400', MapPin]].map(([label, value, Icon]) => (
            <Card key={label} className="flex items-center gap-3 p-4">
              <Icon className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-bold">{label}</p>
                <p className="text-sm text-slate-500">{value}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <Card>
        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Full name" error={errors.name} {...register('name', { required: 'Name is required' })} />
          <Input label="Email" type="email" error={errors.email} {...register('email', { required: 'Email is required' })} />
          <Select label="Inquiry type" {...register('type')}>
            <option>Election onboarding</option>
            <option>Security review</option>
            <option>Backend integration</option>
          </Select>
          <TextArea label="Message" error={errors.message} {...register('message', { required: 'Message is required' })} />
          <Button type="submit" loading={isSubmitting}>Send message</Button>
        </form>
      </Card>
    </main>
  )
}
