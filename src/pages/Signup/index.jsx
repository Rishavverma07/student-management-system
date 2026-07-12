import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import AuthLayout from '../../components/AuthLayout'
import PasswordInput from '../../components/PasswordInput'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'

function Signup() {
  const { signup } = useAuth()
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
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const password = watch('password')

  const onSubmit = (formData) => {
    try {
      signup(formData)
      showToast('Account created successfully')
      navigate('/', { replace: true })
    } catch (error) {
      setError('root', { message: error.message })
    }
  }

  return (
    <AuthLayout
      eyebrow="Create account"
      title="Start using StudentMS"
      description="Create a local admin account saved in your browser storage."
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {errors.root && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
            {errors.root.message}
          </p>
        )}

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Full Name</span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            placeholder="Admin User"
            {...register('name', {
              required: 'Name is required.',
              minLength: {
                value: 3,
                message: 'Name must be at least 3 characters.',
              },
            })}
          />
          {errors.name && (
            <span className="text-xs font-medium text-rose-600">
              {errors.name.message}
            </span>
          )}
        </label>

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

        <PasswordInput
          label="Password"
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
          Create Account
        </button>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link className="font-semibold text-emerald-700" to="/login">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default Signup
