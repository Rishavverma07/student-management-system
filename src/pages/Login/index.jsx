import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { FiArrowRight, FiMail } from 'react-icons/fi'
import AuthLayout from '../../components/AuthLayout'
import PasswordInput from '../../components/PasswordInput'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'

function Login() {
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const {
    formState: { errors },
    handleSubmit,
    register,
    setError,
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (formData) => {
    try {
      login(formData)
      showToast('Signed in successfully')
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (error) {
      setError('root', { message: error.message })
    }
  }

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Sign in to StudentMS"
      description="Use your local account to access the protected dashboard."
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {errors.root && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
            {errors.root.message}
          </p>
        )}

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Email address
          </span>
          <input
            className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50"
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

        <PasswordInput
          label="Password"
          placeholder="Enter password"
          error={errors.password}
          registration={register('password', {
              required: 'Password is required.',
            })}
        />

        <div className="flex items-center justify-between gap-3 text-sm">
          <Link className="font-semibold text-emerald-700" to="/forgot-password">
            Forgot password?
          </Link>
          <span className="text-slate-500">Secure local login</span>
        </div>

        <button
          className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-semibold text-white shadow-lg shadow-emerald-100 transition hover:bg-emerald-700"
          type="submit"
        >
          Login
          <FiArrowRight aria-hidden="true" />
        </button>

        <p className="flex items-center justify-center gap-2 pt-2 text-sm text-slate-600">
          <FiMail aria-hidden="true" />
          New admin?
          <Link className="font-semibold text-emerald-700" to="/signup">
            Create account
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default Login
