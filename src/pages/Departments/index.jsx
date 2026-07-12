import { FiLayers } from 'react-icons/fi'
import useStudents from '../../hooks/useStudents'

function Departments() {
  const { students } = useStudents()
  const departmentSummary = [
    ...new Set(students.map((student) => student.department)),
  ].map((department) => ({
    name: department,
    students: students.filter((student) => student.department === department),
  }))

  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-emerald-700">Insights</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
          Departments
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Review department-wise student strength and active status.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {departmentSummary.map((department) => {
          const activeCount = department.students.filter(
            (student) => student.status === 'Active',
          ).length

          return (
            <article
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              key={department.name}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-slate-950">
                    {department.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {department.students.length} students
                  </p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                  <FiLayers aria-hidden="true" />
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Active</p>
                  <p className="mt-1 text-xl font-bold text-emerald-700">
                    {activeCount}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Inactive</p>
                  <p className="mt-1 text-xl font-bold text-amber-700">
                    {department.students.length - activeCount}
                  </p>
                </div>
              </div>
            </article>
          )
        })}
      </section>
    </main>
  )
}

export default Departments
