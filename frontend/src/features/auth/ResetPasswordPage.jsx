import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button.jsx'
import { Input } from '../../components/common/FormFields.jsx'
import { authService } from '../../services/authService.js'
import { AuthShell } from './AuthShell.jsx'

export default function ResetPasswordPage() {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm()

  async function onSubmit(values) {
    await authService.resetPassword(values)
    toast.success('Password updated')
  }

  return (
    <AuthShell title="Create a new password" description="This UI is ready for a reset token flow once backend endpoints are connected.">
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input label="New password" type="password" error={errors.password} {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Use at least 8 characters' } })} />
        <Input label="Confirm password" type="password" error={errors.confirmPassword} {...register('confirmPassword', { validate: (value) => value === watch('password') || 'Passwords must match' })} />
        <Button type="submit" loading={isSubmitting}>Reset password</Button>
        <Link className="text-center text-sm font-bold text-primary" to="/login">Return to login</Link>
      </form>
    </AuthShell>
  )
}
