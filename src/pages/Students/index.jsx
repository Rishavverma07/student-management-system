import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  FiCheckCircle,
  FiDownload,
  FiFilter,
  FiGrid,
  FiList,
  FiPlus,
  FiRefreshCw,
  FiSearch,
} from 'react-icons/fi'
import Modal from '../../components/Modal'
import StudentCard from '../../components/StudentCard'
import StudentTable from '../../components/Table'
import useStudents from '../../hooks/useStudents'
import useToast from '../../hooks/useToast'

function Students() {
  const {
    students,
    deleteStudent,
    toggleStudentStatus,
    setAllStudentStatus,
  } = useStudents()
  const { showToast } = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [semesterFilter, setSemesterFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('az')
  const [viewMode, setViewMode] = useState('table')
  const [studentToDelete, setStudentToDelete] = useState(null)

  const departments = [
    ...new Set(students.map((student) => student.department)),
  ].sort()
  const semesters = [...new Set(students.map((student) => student.semester))].sort()
  const normalizedSearchTerm = searchTerm.trim().toLowerCase()
  const visibleStudents = students
    .filter((student) =>
      student.fullName.toLowerCase().includes(normalizedSearchTerm),
    )
    .filter((student) =>
      departmentFilter === 'all'
        ? true
        : student.department === departmentFilter,
    )
    .filter((student) =>
      semesterFilter === 'all' ? true : student.semester === semesterFilter,
    )
    .filter((student) =>
      statusFilter === 'all' ? true : student.status === statusFilter,
    )
    .slice()
    .sort((firstStudent, secondStudent) => {
      const comparison = firstStudent.fullName.localeCompare(
        secondStudent.fullName,
      )

      return sortOrder === 'az' ? comparison : -comparison
    })

  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '')
  }, [searchParams])

  const closeDeleteModal = () => {
    setStudentToDelete(null)
  }

  const handleSearchChange = (event) => {
    const value = event.target.value

    setSearchTerm(value)

    if (value.trim()) {
      setSearchParams({ search: value.trim() })
    } else {
      setSearchParams({})
    }
  }

  const handleConfirmDelete = () => {
    deleteStudent(studentToDelete.id)
    showToast('Student deleted successfully')
    closeDeleteModal()
  }

  const resetFilters = () => {
    setSearchTerm('')
    setDepartmentFilter('all')
    setSemesterFilter('all')
    setStatusFilter('all')
    setSortOrder('az')
    setSearchParams({})
  }

  const handleToggleStatus = (student) => {
    toggleStudentStatus(student.id)
    showToast(
      `${student.fullName} marked ${
        student.status === 'Active' ? 'Inactive' : 'Active'
      }`,
    )
  }

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast('Copied to clipboard')
    } catch {
      showToast('Copy failed', 'info')
    }
  }

  const exportStudents = () => {
    const headers = [
      'Full Name',
      'Registration Number',
      'Roll Number',
      'Email',
      'Phone Number',
      'Department',
      'Semester',
      'Status',
    ]
    const rows = visibleStudents.map((student) => [
      student.fullName,
      student.registrationNumber,
      student.rollNumber,
      student.email,
      student.phoneNumber,
      student.department,
      student.semester,
      student.status,
    ])
    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'students.csv'
    link.click()
    URL.revokeObjectURL(url)
    showToast('Student CSV exported')
  }

  const updateAllStatuses = (status) => {
    setAllStudentStatus(status)
    showToast(`All students marked ${status}`)
  }

  return (
    <>
      <main className="space-y-6">
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-emerald-700">
              Student Management
            </p>
            <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              All Students
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              View and manage every student record in the system.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
              <button
                className={`inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-semibold transition ${
                  viewMode === 'table'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
                type="button"
                onClick={() => setViewMode('table')}
              >
                <FiList aria-hidden="true" />
                Table
              </button>
              <button
                className={`inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-semibold transition ${
                  viewMode === 'grid'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
                type="button"
                onClick={() => setViewMode('grid')}
              >
                <FiGrid aria-hidden="true" />
                Cards
              </button>
            </div>

            <Link
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm shadow-emerald-100 transition hover:bg-emerald-700"
              to="/students/add"
            >
              <FiPlus aria-hidden="true" />
              Add Student
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Visible Records</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">
              {visibleStudents.length}
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Selected Department
            </p>
            <p className="mt-2 truncate text-lg font-bold text-slate-950">
              {departmentFilter === 'all' ? 'All departments' : departmentFilter}
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Current View</p>
            <p className="mt-2 text-lg font-bold capitalize text-slate-950">
              {viewMode} view
            </p>
          </article>
        </section>

        <section className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm xl:flex-row xl:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-950">
              Bulk Actions
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Quickly update status or export the currently visible records.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              type="button"
              onClick={() => updateAllStatuses('Active')}
            >
              <FiCheckCircle aria-hidden="true" />
              Mark All Active
            </button>
            <button
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
              type="button"
              onClick={() => updateAllStatuses('Inactive')}
            >
              <FiRefreshCw aria-hidden="true" />
              Mark All Inactive
            </button>
            <button
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800"
              type="button"
              onClick={exportStudents}
            >
              <FiDownload aria-hidden="true" />
              Export CSV
            </button>
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">
                Student Records
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Showing {visibleStudents.length} of {students.length} students.
              </p>
            </div>

            <label className="flex h-11 w-full items-center gap-2 rounded-lg border border-slate-300 px-3 text-slate-500 transition focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-50 lg:max-w-sm">
              <FiSearch aria-hidden="true" />
              <span className="sr-only">Search students by name</span>
              <input
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                onChange={handleSearchChange}
                placeholder="Search by student name"
                type="search"
                value={searchTerm}
              />
            </label>
          </div>

          <div className="grid gap-3 border-b border-slate-200 bg-slate-50 p-5 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1fr_auto]">
            <label className="space-y-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <FiFilter aria-hidden="true" />
                Department
              </span>
              <select
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                onChange={(event) => setDepartmentFilter(event.target.value)}
                value={departmentFilter}
              >
                <option value="all">All departments</option>
                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Status
              </span>
              <select
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                onChange={(event) => setStatusFilter(event.target.value)}
                value={statusFilter}
              >
                <option value="all">All statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Semester
              </span>
              <select
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                onChange={(event) => setSemesterFilter(event.target.value)}
                value={semesterFilter}
              >
                <option value="all">All semesters</option>
                {semesters.map((semester) => (
                  <option key={semester} value={semester}>
                    {semester}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Sort by Name
              </span>
              <select
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                onChange={(event) => setSortOrder(event.target.value)}
                value={sortOrder}
              >
                <option value="az">A to Z</option>
                <option value="za">Z to A</option>
              </select>
            </label>

            <button
              className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              type="button"
              onClick={resetFilters}
            >
              <FiRefreshCw aria-hidden="true" />
              Reset
            </button>
          </div>

          {viewMode === 'table' ? (
            <StudentTable
              students={visibleStudents}
              onDelete={setStudentToDelete}
              onToggleStatus={handleToggleStatus}
              onCopy={handleCopy}
            />
          ) : (
            <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
              {visibleStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onDelete={setStudentToDelete}
                  onToggleStatus={handleToggleStatus}
                  onCopy={handleCopy}
                />
              ))}
            </div>
          )}

          {visibleStudents.length === 0 && (
            <div className="p-10 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                <FiSearch aria-hidden="true" />
              </div>
              <p className="mt-4 font-semibold text-slate-950">
                No students match your filters
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filter options.
              </p>
              <button
                className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                type="button"
                onClick={resetFilters}
              >
                <FiRefreshCw aria-hidden="true" />
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      <Modal
        isOpen={Boolean(studentToDelete)}
        title="Delete student?"
        message={`This will remove ${studentToDelete?.fullName || 'this student'} from the student list.`}
        confirmLabel="Delete"
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}

export default Students
