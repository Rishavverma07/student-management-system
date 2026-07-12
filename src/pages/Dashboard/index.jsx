import { Link } from 'react-router-dom'
import {
  FiArrowUpRight,
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiPlus,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import useStudents from '../../hooks/useStudents'

const formatSemester = (semesterNumber) => {
  const suffixes = ['th', 'st', 'nd', 'rd']
  const value = semesterNumber % 100
  const suffix = suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0]

  return `${semesterNumber}${suffix}`
}

function Dashboard() {
  const { students } = useStudents()
  const departments = [...new Set(students.map((student) => student.department))]
  const activeStudents = students.filter((student) => student.status === 'Active')
  const recentStudents = students.slice(0, 4)
  const activeRate = students.length
    ? Math.round((activeStudents.length / students.length) * 100)
    : 0
  const highestSemester =
    students
      .map((student) => Number.parseInt(student.semester, 10))
      .filter(Boolean)
      .sort((first, second) => second - first)[0] || 0
  const departmentSummary = departments.map((department) => {
    const count = students.filter((student) => student.department === department)
      .length
    const percentage = students.length
      ? Math.round((count / students.length) * 100)
      : 0

    return { department, count, percentage }
  })
  const dashboardStats = [
    {
      label: 'Total Students',
      value: students.length,
      icon: FiUsers,
      iconClass: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Departments',
      value: departments.length,
      icon: FiBookOpen,
      iconClass: 'bg-teal-50 text-teal-700',
    },
    {
      label: 'Active Students',
      value: activeStudents.length,
      icon: FiCheckCircle,
      iconClass: 'bg-lime-50 text-lime-700',
    },
  ]
  const activityItems = [
    {
      title: 'Admission queue reviewed',
      description: `${recentStudents.length} recent student records checked`,
      icon: FiCheckCircle,
    },
    {
      title: 'Department health updated',
      description: `${departments.length} departments are being tracked`,
      icon: FiTrendingUp,
    },
    {
      title: 'Profile data synced',
      description: `${activeRate}% of students are marked active`,
      icon: FiClock,
    },
  ]

  return (
    <main className="space-y-8">
      <section className="overflow-hidden rounded-xl border border-white/60 bg-white shadow-xl shadow-slate-950/10">
        <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0f766e_0%,#134e4a_42%,#172554_100%)] p-7">
          <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-emerald-300/15 blur-2xl" />
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="relative">
              <p className="inline-flex rounded-full bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-100 ring-1 ring-white/20">
                Academic Command Center
              </p>
              <h1 className="mt-3 max-w-2xl text-2xl font-semibold leading-tight tracking-normal text-white sm:text-3xl">
                Manage admissions, departments, and student progress.
              </h1>
              <p className="mt-3 max-w-2xl text-sm font-normal leading-6 text-slate-200">
                StudentMS gives admins a focused control room for records,
                activity, status changes, and academic reporting.
              </p>
            </div>
            <div className="relative flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white px-4 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-emerald-50"
                to="/students"
              >
                View Records
                <FiArrowUpRight aria-hidden="true" />
              </Link>
              <Link
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-emerald-300"
                to="/students/add"
              >
                <FiPlus aria-hidden="true" />
                Add Student
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-4 bg-[#eef5f1] p-6 md:grid-cols-3">
          <div className="rounded-xl border border-white bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-emerald-700">Active Rate</p>
            <p className="mt-2 text-4xl font-bold text-slate-950">
              {activeRate}%
            </p>
            <div className="mt-4 h-2 rounded-full bg-slate-100">
              <div
                className="h-2 rounded-full bg-emerald-600"
                style={{ width: `${activeRate}%` }}
              />
            </div>
          </div>
          <div className="rounded-xl border border-white bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-emerald-700">
              Highest Semester
            </p>
            <p className="mt-2 text-4xl font-bold text-slate-950">
              {highestSemester ? formatSemester(highestSemester) : 'N/A'}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Based on current records
            </p>
          </div>
          <div className="rounded-xl border border-white bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-emerald-700">Current session</p>
            <p className="mt-2 text-4xl font-bold text-slate-950">2026</p>
            <p className="mt-2 text-sm text-slate-500">Academic Year</p>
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

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">
                Department Distribution
              </h2>
              <p className="text-sm text-slate-500">
                Student strength by department.
              </p>
            </div>
            <FiBookOpen className="text-emerald-600" aria-hidden="true" />
          </div>
          <div className="mt-5 space-y-4">
            {departmentSummary.map((item) => (
              <div key={item.department}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {item.department}
                  </span>
                  <span className="text-slate-500">{item.count} students</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-emerald-600"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-950">
            Recent Activity
          </h2>
          <div className="mt-5 space-y-4">
            {activityItems.map((item) => {
              const Icon = item.icon

              return (
                <div className="flex gap-3" key={item.title}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      {item.title}
                    </p>
                    <p className="text-sm text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </article>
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
          <span className="text-sm font-medium text-emerald-700">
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
