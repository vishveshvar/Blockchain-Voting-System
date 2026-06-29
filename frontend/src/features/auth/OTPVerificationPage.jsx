import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button.jsx'
import { Input } from '../../components/common/FormFields.jsx'
import { authService } from '../../services/authService.js'
import { AuthShell } from './AuthShell.jsx'

export default function OTPVerificationPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  async function onSubmit({ code }) {
    const response = await authService.verifyOtp(code)
    if (response.data.verified) {
      toast.success('OTP verified')
    } else {
      toast.error('Enter a valid 6 digit OTP')
    }
  }

  return (
    <AuthShell title="Verify OTP" description="Confirm the one-time code sent to your registered email or phone number.">
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input label="6 digit code" inputMode="numeric" maxLength={6} error={errors.code} {...register('code', { required: 'OTP is required', minLength: { value: 6, message: 'Enter 6 digits' } })} />
        <Button type="submit" loading={isSubmitting}>Verify code</Button>
        <Link className="text-center text-sm font-bold text-primary" to="/login">Continue to login</Link>
      </form>
    </AuthShell>
  )
}
