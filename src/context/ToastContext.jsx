import { createContext, useState } from 'react'
import { FiCheckCircle, FiInfo, FiX } from 'react-icons/fi'

export const ToastContext = createContext(null)

function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    window.setTimeout(() => setToast(null), 2500)
  }

  const ToastIcon = toast?.type === 'success' ? FiCheckCircle : FiInfo

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-lg border border-slate-200 bg-white p-4 shadow-xl">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-emerald-600">
              <ToastIcon aria-hidden="true" />
            </span>
            <p className="text-sm font-medium text-slate-800">
              {toast.message}
            </p>
            <button
              className="text-slate-400 transition hover:text-slate-700"
              type="button"
              onClick={() => setToast(null)}
              aria-label="Close notification"
            >
              <FiX aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  )
}

export default ToastProvider
