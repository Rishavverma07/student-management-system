import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiBell, FiMenu, FiPlus, FiSearch, FiX } from 'react-icons/fi'

const navLinks = [
  { label: 'Dashboard', path: '/' },
  { label: 'Students', path: '/students' },
  { label: 'Add Student', path: '/students/add' },
]

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const getNavLinkClass = ({ isActive }) =>
    [
      'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'bg-indigo-50 text-indigo-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950',
    ].join(' ')

  const getMobileNavLinkClass = ({ isActive }) =>
    [
      'block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
      isActive
        ? 'bg-indigo-50 text-indigo-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950',
    ].join(' ')

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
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
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm shadow-indigo-200">
              SM
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-semibold text-slate-950">
                StudentMS
              </span>
              <span className="block text-xs text-slate-500">
                Admin dashboard
              </span>
            </span>
          </NavLink>
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              className={getNavLinkClass}
              end={link.path === '/'}
              key={link.path}
              to={link.path}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="hidden h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-500 lg:flex">
            <FiSearch aria-hidden="true" />
            <span className="sr-only">Search students</span>
            <input
              className="w-44 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              placeholder="Search students"
              type="search"
            />
          </label>

          <NavLink
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-indigo-600 px-3 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700"
            to="/students/add"
          >
            <FiPlus aria-hidden="true" />
            <span className="hidden sm:inline">Add Student</span>
          </NavLink>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            type="button"
            aria-label="View notifications"
          >
            <FiBell aria-hidden="true" />
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink
                className={getMobileNavLinkClass}
                end={link.path === '/'}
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
              placeholder="Search students"
              type="search"
            />
          </label>
        </div>
      )}
    </header>
  )
}

export default Navbar
