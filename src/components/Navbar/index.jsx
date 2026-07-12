import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  FiBell,
  FiLogOut,
  FiMenu,
  FiPlus,
  FiSearch,
  FiUser,
  FiX,
} from 'react-icons/fi'
import useAuth from '../../hooks/useAuth'

const navLinks = [
  { label: 'Dashboard', path: '/', end: true },
  { label: 'Students', path: '/students', end: true },
  { label: 'Add Student', path: '/students/add', end: true },
]

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const { currentUser, logout } = useAuth()

  const getNavLinkClass = ({ isActive }) =>
    [
      'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'bg-emerald-50 text-emerald-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950',
    ].join(' ')

  const getMobileNavLinkClass = ({ isActive }) =>
    [
      'block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
      isActive
        ? 'bg-emerald-50 text-emerald-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950',
    ].join(' ')

  const handleSearchChange = (event) => {
    const value = event.target.value
    const params = new URLSearchParams()

    setSearchTerm(value)

    if (value.trim()) {
      params.set('search', value.trim())
    }

    navigate(`/students${params.toString() ? `?${params.toString()}` : ''}`)
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <nav
        className="flex min-h-16 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <div className="flex items-center gap-3">
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 md:hidden"
            type="button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <FiX aria-hidden="true" />
            ) : (
              <FiMenu aria-hidden="true" />
            )}
          </button>

          <NavLink className="flex items-center gap-3" to="/">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500 text-sm font-bold text-slate-950 shadow-sm shadow-emerald-100">
              SM
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-base font-semibold text-slate-950">
                StudentMS
              </span>
              <span className="block text-xs text-slate-500">
                Academic command center
              </span>
            </span>
          </NavLink>
        </div>

        <div className="hidden items-center gap-2 rounded-xl bg-slate-100 p-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              className={getNavLinkClass}
              end={link.end}
              key={link.path}
              to={link.path}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="hidden h-12 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-slate-500 lg:flex">
            <FiSearch aria-hidden="true" />
            <span className="sr-only">Search students</span>
            <input
              className="w-56 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              onChange={handleSearchChange}
              placeholder="Search students"
              type="search"
              value={searchTerm}
            />
          </label>

          <NavLink
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-emerald-500 px-4 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-emerald-400"
            to="/students/add"
          >
            <FiPlus aria-hidden="true" />
            <span className="hidden sm:inline">Add Student</span>
          </NavLink>

          <button
            className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            type="button"
            aria-label="View notifications"
          >
            <FiBell aria-hidden="true" />
          </button>
          <div className="hidden items-center gap-3 pl-2 lg:flex">
            <div className="text-right leading-tight">
              <p className="text-sm font-semibold text-slate-950">
                {currentUser?.name || 'admin'}
              </p>
              <p className="text-xs text-slate-500">Signed in</p>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
              <FiUser aria-hidden="true" />
            </span>
            <button
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-rose-50 hover:text-rose-600"
              type="button"
              onClick={handleLogout}
              aria-label="Logout"
            >
              <FiLogOut aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink
                className={getMobileNavLinkClass}
                end={link.end}
                key={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                to={link.path}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <label className="mt-3 flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-500">
            <FiSearch aria-hidden="true" />
            <span className="sr-only">Search students</span>
            <input
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              onChange={handleSearchChange}
              placeholder="Search students"
              type="search"
              value={searchTerm}
            />
          </label>
        </div>
      )}
    </header>
  )
}

export default Navbar
