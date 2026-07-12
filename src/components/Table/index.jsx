import { Link } from 'react-router-dom'
import {
  FiCopy,
  FiEdit3,
  FiEye,
  FiRefreshCw,
  FiTrash2,
} from 'react-icons/fi'

function StudentTable({ students, onDelete, onToggleStatus, onCopy }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[1180px] divide-y divide-slate-200 text-left text-sm xl:min-w-full">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-3 font-semibold">Student</th>
            <th className="px-5 py-3 font-semibold">Registration</th>
            <th className="px-5 py-3 font-semibold">Department</th>
            <th className="px-5 py-3 font-semibold">Semester</th>
            <th className="px-5 py-3 font-semibold">Phone</th>
            <th className="px-5 py-3 font-semibold">Status</th>
            <th className="sticky right-0 z-10 bg-slate-50 px-5 py-3 text-right font-semibold shadow-[-8px_0_16px_-16px_rgba(15,23,42,0.45)]">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {students.map((student) => (
            <tr className="transition hover:bg-slate-50" key={student.id}>
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <img
                    alt={student.fullName}
                    className="h-11 w-11 rounded-full object-cover"
                    src={student.profilePhoto}
                  />
                  <div>
                    <p className="font-semibold text-slate-950">
                      {student.fullName}
                    </p>
                    <p className="max-w-52 truncate text-xs text-slate-500">
                      {student.email}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-4">
                <p className="font-medium text-slate-700">
                  {student.registrationNumber}
                </p>
                <p className="text-xs text-slate-500">
                  Roll: {student.rollNumber}
                </p>
              </td>
              <td className="px-5 py-4 text-slate-600">
                {student.department}
              </td>
              <td className="px-5 py-4 text-slate-600">{student.semester}</td>
              <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                {student.phoneNumber}
              </td>
              <td className="px-5 py-4">
                <button
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold transition hover:ring-2 hover:ring-offset-2 ${
                    student.status === 'Active'
                      ? 'bg-emerald-50 text-emerald-700 hover:ring-emerald-100'
                      : 'bg-amber-50 text-amber-700 hover:ring-amber-100'
                  }`}
                  type="button"
                  onClick={() => onToggleStatus(student)}
                  title="Click to toggle status"
                >
                  {student.status}
                </button>
              </td>
              <td className="sticky right-0 bg-white px-5 py-4 shadow-[-8px_0_16px_-16px_rgba(15,23,42,0.45)]">
                <div className="flex justify-end gap-2">
                  <Link
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
                    to={`/students/${student.id}`}
                    aria-label={`View ${student.fullName}`}
                  >
                    <FiEye aria-hidden="true" />
                  </Link>
                  <Link
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
                    to={`/students/${student.id}/edit`}
                    aria-label={`Edit ${student.fullName}`}
                  >
                    <FiEdit3 aria-hidden="true" />
                  </Link>
                  <button
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
                    type="button"
                    onClick={() => onToggleStatus(student)}
                    aria-label={`Toggle ${student.fullName} status`}
                  >
                    <FiRefreshCw aria-hidden="true" />
                  </button>
                  <button
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
                    type="button"
                    onClick={() => onCopy(student.email)}
                    aria-label={`Copy ${student.fullName} email`}
                  >
                    <FiCopy aria-hidden="true" />
                  </button>
                  <button
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rose-200 text-rose-600 transition hover:bg-rose-50"
                    type="button"
                    onClick={() => onDelete(student)}
                    aria-label={`Delete ${student.fullName}`}
                  >
                    <FiTrash2 aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable
