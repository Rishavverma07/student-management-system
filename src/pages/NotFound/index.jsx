import { Link } from 'react-router-dom'
import { FiArrowLeft, FiHome } from 'react-icons/fi'

function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center">
      <section className="w-full max-w-xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold text-emerald-700">404 Error</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700"
            to="/"
          >
            <FiHome aria-hidden="true" />
            Go to Dashboard
          </Link>
          <Link
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            to="/students"
          >
            <FiArrowLeft aria-hidden="true" />
            View Students
          </Link>
        </div>
      </section>
    </main>
  )
}

export default NotFound
