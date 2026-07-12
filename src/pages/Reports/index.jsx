import { FiActivity, FiBarChart2, FiCheckCircle } from 'react-icons/fi'
import useStudents from '../../hooks/useStudents'

function Reports() {
  const { students } = useStudents()
  const activeStudents = students.filter((student) => student.status === 'Active')
  const activeRate = students.length
    ? Math.round((activeStudents.length / students.length) * 100)
    : 0
  const reports = [
    {
      label: 'Active Rate',
      value: `${activeRate}%`,
      icon: FiActivity,
    },
    {
      label: 'Total Records',
      value: students.length,
      icon: FiBarChart2,
    },
    {
      label: 'Verified Profiles',
      value: activeStudents.length,
      icon: FiCheckCircle,
    },
  ]

  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-emerald-700">Reports</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
          Academic Reports
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          High-level operational metrics from local student data.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {reports.map((report) => {
          const Icon = report.icon

          return (
            <article
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              key={report.label}
            >
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                <Icon aria-hidden="true" />
              </span>
              <p className="mt-4 text-sm font-medium text-slate-500">
                {report.label}
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-950">
                {report.value}
              </p>
            </article>
          )
        })}
      </section>
    </main>
  )
}

export default Reports
