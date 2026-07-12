import { Link } from 'react-router-dom'
import {
  FiCopy,
  FiEdit3,
  FiEye,
  FiMail,
  FiPhone,
  FiRefreshCw,
  FiTrash2,
} from 'react-icons/fi'

function StudentCard({ student, onDelete, onToggleStatus, onCopy }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            alt={student.fullName}
            className="h-14 w-14 rounded-full object-cover ring-4 ring-emerald-50"
            src={student.profilePhoto}
          />
          <div>
            <h3 className="font-semibold text-slate-950">
              {student.fullName}
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {student.rollNumber} • {student.semester}
            </p>
          </div>
        </div>

        <button
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            student.status === 'Active'
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-amber-50 text-amber-700'
          }`}
          type="button"
          onClick={() => onToggleStatus(student)}
          title="Click to toggle status"
        >
          {student.status}
        </button>
      </div>

      <div className="mt-4 rounded-lg bg-slate-50 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Department
        </p>
        <p className="mt-1 text-sm font-semibold text-slate-800">
          {student.department}
        </p>
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <FiMail className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span className="truncate">{student.email}</span>
        </p>
        <p className="flex items-center gap-2">
          <FiPhone className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          {student.phoneNumber}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-5 gap-2">
        <Link
          className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
          to={`/students/${student.id}`}
          aria-label={`View ${student.fullName}`}
        >
          <FiEye aria-hidden="true" />
        </Link>
        <Link
          className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
          to={`/students/${student.id}/edit`}
          aria-label={`Edit ${student.fullName}`}
        >
          <FiEdit3 aria-hidden="true" />
        </Link>
        <button
          className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
          type="button"
          onClick={() => onToggleStatus(student)}
          aria-label={`Toggle ${student.fullName} status`}
        >
          <FiRefreshCw aria-hidden="true" />
        </button>
        <button
          className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
          type="button"
          onClick={() => onCopy(student.email)}
          aria-label={`Copy ${student.fullName} email`}
        >
          <FiCopy aria-hidden="true" />
        </button>
        <button
          className="inline-flex h-10 items-center justify-center rounded-lg border border-rose-200 text-rose-600 transition hover:bg-rose-50"
          type="button"
          onClick={() => onDelete(student)}
          aria-label={`Delete ${student.fullName}`}
        >
          <FiTrash2 aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

export default StudentCard
