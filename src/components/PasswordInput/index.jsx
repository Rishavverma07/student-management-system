import { useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'

function PasswordInput({
  error,
  label,
  placeholder,
  registration,
}) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <div className="relative">
        <input
          className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 pr-12 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50"
          type={isVisible ? 'text' : 'password'}
          placeholder={placeholder}
          {...registration}
        />
        <button
          className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-950"
          type="button"
          onClick={() => setIsVisible((current) => !current)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
        >
          {isVisible ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
        </button>
      </div>
      {error && (
        <span className="text-xs font-medium text-rose-600">
          {error.message}
        </span>
      )}
    </label>
  )
}

export default PasswordInput
