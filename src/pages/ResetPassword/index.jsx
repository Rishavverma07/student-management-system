import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import AuthLayout from '../../components/AuthLayout'
import PasswordInput from '../../components/PasswordInput'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'

function ResetPassword() {
  const { resetPassword } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const {
    formState: { errors },
    handleSubmit,
    register,
    setError,
    watch,
  } = useForm({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })
  const password = watch('password')

  const onSubmit = ({ password: newPassword }) => {
    try {
      resetPassword(newPassword)
      showToast('Password reset successfully')
      navigate('/login', { replace: true })
    } catch (error) {
      setError('root', { message: error.message })
    }
  }

  return (
    <AuthLayout
      eyebrow="New password"
      title="Reset Password"
      description="Set a new local password for your StudentMS account."
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {errors.root && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
            {errors.root.message}
          </p>
        )}

        <PasswordInput
          label="New Password"
          placeholder="Minimum 6 characters"
          error={errors.password}
          registration={register('password', {
              required: 'Password is required.',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters.',
              },
            })}
        />

        <PasswordInput
          label="Confirm Password"
          placeholder="Repeat password"
          error={errors.confirmPassword}
          registration={register('confirmPassword', {
              required: 'Please confirm your password.',
              validate: (value) => value === password || 'Passwords do not match.',
            })}
        />

        <button
          className="h-11 w-full rounded-lg bg-emerald-500 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          type="submit"
        >
          Reset Password
        </button>

        <Link className="block text-center text-sm font-semibold text-slate-600" to="/login">
          Back to login
        </Link>
      </form>
    </AuthLayout>
  )
}

export default ResetPassword
