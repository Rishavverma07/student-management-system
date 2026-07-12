import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import AuthLayout from '../../components/AuthLayout'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'

function ForgotPassword() {
  const { requestPasswordReset } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const {
    formState: { errors },
    handleSubmit,
    register,
    setError,
  } = useForm({ defaultValues: { email: '' } })

  const onSubmit = ({ email }) => {
    try {
      requestPasswordReset(email)
      showToast('Reset request verified')
      navigate('/reset-password')
    } catch (error) {
      setError('root', { message: error.message })
    }
  }

  return (
    <AuthLayout
      eyebrow="Password help"
      title="Forgot Password"
      description="Enter your account email to unlock the reset password form."
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {errors.root && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
            {errors.root.message}
          </p>
        )}

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Email</span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            type="email"
            placeholder="admin@studentms.com"
            {...register('email', {
              required: 'Email is required.',
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: 'Enter a valid email address.',
              },
            })}
          />
          {errors.email && (
            <span className="text-xs font-medium text-rose-600">
              {errors.email.message}
            </span>
          )}
        </label>

        <button
          className="h-11 w-full rounded-lg bg-emerald-500 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          type="submit"
        >
          Continue
        </button>

        <Link className="block text-center text-sm font-semibold text-slate-600" to="/login">
          Back to login
        </Link>
      </form>
    </AuthLayout>
  )
}

export default ForgotPassword
