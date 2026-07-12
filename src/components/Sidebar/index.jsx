import { NavLink } from 'react-router-dom'
import {
  FiBookOpen,
  FiGrid,
  FiPlusCircle,
  FiSettings,
  FiUsers,
} from 'react-icons/fi'

const menuItems = [
  { label: 'Dashboard', path: '/', icon: FiGrid, end: true },
  { label: 'Students', path: '/students', icon: FiUsers },
  { label: 'Add Student', path: '/students/add', icon: FiPlusCircle },
]

function Sidebar() {
  const getLinkClass = ({ isActive }) =>
    [
      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
      isActive
        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
        : 'text-slate-600 hover:bg-white hover:text-slate-950',
    ].join(' ')

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-slate-200 py-6 pr-5 md:block">
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="mb-6 rounded-lg border border-slate-200 bg-white p-4">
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

          <nav className="space-y-1" aria-label="Sidebar navigation">
            {menuItems.map((item) => {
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
        </div>

        <NavLink
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-white hover:text-slate-950"
          to="/settings"
        >
          <FiSettings className="h-4 w-4" aria-hidden="true" />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
