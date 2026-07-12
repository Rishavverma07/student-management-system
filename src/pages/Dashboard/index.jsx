import { FiBookOpen, FiCheckCircle, FiUsers } from 'react-icons/fi'
import useStudents from '../../hooks/useStudents'

function Dashboard() {
  const { students } = useStudents()
  const departments = new Set(students.map((student) => student.department))
  const activeStudents = students.filter((student) => student.status === 'Active')
  const recentStudents = students.slice(0, 4)
  const dashboardStats = [
    {
      label: 'Total Students',
      value: students.length,
      icon: FiUsers,
      iconClass: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Departments',
      value: departments.size,
      icon: FiBookOpen,
      iconClass: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Active Students',
      value: activeStudents.length,
      icon: FiCheckCircle,
      iconClass: 'bg-sky-50 text-sky-700',
    },
  ]

  return (
    <main className="space-y-8">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-medium text-indigo-700">
              Student Management System
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-normal text-slate-950 sm:text-3xl">
              Welcome back, Admin
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Monitor student records, department activity, and recent
              admissions from one clean dashboard.
            </p>
          </div>
          <div className="rounded-lg bg-slate-950 px-4 py-3 text-white">
            <p className="text-xs text-slate-300">Current session</p>
            <p className="text-lg font-semibold">2026 Academic Year</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dashboardStats.map((stat) => {
          const Icon = stat.icon

          return (
            <article
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              key={stat.label}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-slate-950">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`grid h-12 w-12 place-items-center rounded-lg ${stat.iconClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
            </article>
          )
        })}
      </section>

      <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">
              Recent Students
            </h2>
            <p className="text-sm text-slate-500">
              Latest student records added to the system.
            </p>
          </div>
          <span className="text-sm font-medium text-indigo-700">
            {recentStudents.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Student</th>
                <th className="px-5 py-3 font-semibold">Roll No.</th>
                <th className="px-5 py-3 font-semibold">Department</th>
                <th className="px-5 py-3 font-semibold">Semester</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentStudents.map((student) => (
                <tr className="transition hover:bg-slate-50" key={student.id}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        alt={student.fullName}
                        className="h-10 w-10 rounded-full object-cover"
                        src={student.profilePhoto}
                      />
                      <div>
                        <p className="font-semibold text-slate-950">
                          {student.fullName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-700">
                    {student.rollNumber}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {student.department}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {student.semester}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        student.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default Dashboard
