import { NavLink } from 'react-router-dom'
import {
  FiBarChart2,
  FiBookOpen,
  FiGrid,
  FiLayers,
  FiPlusCircle,
  FiSettings,
  FiUsers,
} from 'react-icons/fi'
import useStudents from '../../hooks/useStudents'

const menuSections = [
  {
    title: 'Main',
    items: [
      { label: 'Dashboard', path: '/', icon: FiGrid, end: true },
      { label: 'Students', path: '/students', icon: FiUsers, end: true },
      {
        label: 'Add Student',
        path: '/students/add',
        icon: FiPlusCircle,
        end: true,
      },
    ],
  },
  {
    title: 'Insights',
    items: [
      { label: 'Departments', path: '/departments', icon: FiLayers, end: true },
      { label: 'Reports', path: '/reports', icon: FiBarChart2, end: true },
    ],
  },
]

function Sidebar() {
  const { students } = useStudents()
  const activeStudents = students.filter((student) => student.status === 'Active')
  const inactiveStudents = students.length - activeStudents.length
  const departments = new Set(students.map((student) => student.department))

  const getLinkClass = ({ isActive }) =>
    [
      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
      isActive
        ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-100'
        : 'text-slate-600 hover:bg-white hover:text-slate-950',
    ].join(' ')

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 border-r border-slate-200 py-6 pr-5 md:block">
      <div className="flex h-full flex-col justify-between">
        <div className="min-h-0 overflow-y-auto pr-1">
          <div className="mb-5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                <FiBookOpen aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-950">
                  Academic Panel
                </p>
                <p className="text-xs text-slate-500">Session 2026</p>
              </div>
            </div>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-xs font-medium text-slate-500">Students</p>
              <p className="mt-1 text-xl font-bold text-slate-950">
                {students.length}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-xs font-medium text-slate-500">Departments</p>
              <p className="mt-1 text-xl font-bold text-slate-950">
                {departments.size}
              </p>
            </div>
          </div>

          <div className="mb-6 rounded-lg border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
              <span>Status</span>
              <span>{students.length} total</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Active</span>
                  <span className="font-semibold text-emerald-700">
                    {activeStudents.length}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-emerald-600"
                    style={{
                      width: `${
                        students.length
                          ? (activeStudents.length / students.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Inactive</span>
                <span className="font-semibold text-amber-700">
                  {inactiveStudents}
                </span>
              </div>
            </div>
          </div>

          {menuSections.map((section) => (
            <nav
              className="mb-5 space-y-1"
              aria-label={`${section.title} navigation`}
              key={section.title}
            >
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                {section.title}
              </p>
              {section.items.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    className={getLinkClass}
                    end={item.end}
                    key={item.path}
                    to={item.path}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </nav>
          ))}
        </div>

        <NavLink className={getLinkClass} to="/settings" end>
          <FiSettings className="h-4 w-4" aria-hidden="true" />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
