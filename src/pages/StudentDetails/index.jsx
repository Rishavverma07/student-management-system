import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiEdit3, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import useStudents from '../../hooks/useStudents'

function StudentDetails() {
  const { studentId } = useParams()
  const { getStudentById } = useStudents()
  const selectedStudent = getStudentById(studentId)

  if (!selectedStudent) {
    return (
      <main className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-950">
          Student Not Found
        </h1>
        <p className="text-sm text-slate-600">
          The student profile you are looking for does not exist.
        </p>
        <Link
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700"
          to="/students"
        >
          <FiArrowLeft aria-hidden="true" />
          Back to Students
        </Link>
      </main>
    )
  }

  const profileFields = [
    ['Registration Number', selectedStudent.registrationNumber],
    ['Roll Number', selectedStudent.rollNumber],
    ['Gender', selectedStudent.gender],
    ['Date of Birth', selectedStudent.dateOfBirth],
    ['Department', selectedStudent.department],
    ['Semester', selectedStudent.semester],
  ]

  return (
    <main className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-950"
          to="/students"
        >
          <FiArrowLeft aria-hidden="true" />
          Back to Students
        </Link>

        <Link
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm shadow-emerald-100 transition hover:bg-emerald-700"
          to={`/students/${selectedStudent.id}/edit`}
        >
          <FiEdit3 aria-hidden="true" />
          Edit Student
        </Link>
      </div>

      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-950 p-6 text-white">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <img
              alt={selectedStudent.fullName}
              className="h-24 w-24 rounded-full border-4 border-white/20 object-cover"
              src={selectedStudent.profilePhoto}
            />
            <div>
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                  selectedStudent.status === 'Active'
                    ? 'bg-emerald-400/15 text-emerald-200'
                    : 'bg-amber-400/15 text-amber-200'
                }`}
              >
                {selectedStudent.status}
              </span>
              <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                {selectedStudent.fullName}
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                {selectedStudent.department} • {selectedStudent.semester}{' '}
                Semester
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">
              Academic Information
            </h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {profileFields.map(([label, value]) => (
                <div className="rounded-lg bg-slate-50 p-4" key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-950">
              Contact Details
            </h2>
            <div className="mt-4 space-y-3">
              <p className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
                <FiMail className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                {selectedStudent.email}
              </p>
              <p className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
                <FiPhone
                  className="h-4 w-4 text-emerald-600"
                  aria-hidden="true"
                />
                {selectedStudent.phoneNumber}
              </p>
              <p className="flex items-start gap-3 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <FiMapPin
                  className="mt-1 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                {selectedStudent.address}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default StudentDetails
