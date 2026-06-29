import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button.jsx'
import { Input } from '../../components/common/FormFields.jsx'
import { authService } from '../../services/authService.js'
import { AuthShell } from './AuthShell.jsx'

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  async function onSubmit({ email }) {
    await authService.sendPasswordReset(email)
    toast.success('Reset link sent')
  }

  return (
    <AuthShell title="Recover your account" description="Enter your registered email and BlockVote will queue a secure reset link.">
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Email" type="email" error={errors.email} {...register('email', { required: 'Email is required' })} />
        <Button type="submit" loading={isSubmitting}>Send reset link</Button>
        <Link className="text-center text-sm font-bold text-primary" to="/login">Return to login</Link>
      </form>
    </AuthShell>
  )
}
