import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiFilter, FiPlus, FiSearch } from 'react-icons/fi'
import Modal from '../../components/Modal'
import StudentTable from '../../components/Table'
import useStudents from '../../hooks/useStudents'
import useToast from '../../hooks/useToast'

function Students() {
  const { students, deleteStudent } = useStudents()
  const { showToast } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [semesterFilter, setSemesterFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('az')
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
    .slice()
    .sort((firstStudent, secondStudent) => {
      const comparison = firstStudent.fullName.localeCompare(
        secondStudent.fullName,
      )

      return sortOrder === 'az' ? comparison : -comparison
    })

  const closeDeleteModal = () => {
    setStudentToDelete(null)
  }

  const handleConfirmDelete = () => {
    deleteStudent(studentToDelete.id)
    showToast('Student deleted successfully')
    closeDeleteModal()
  }

  return (
    <>
      <main className="space-y-6">
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-indigo-700">
              Student Management
            </p>
            <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              All Students
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              View and manage every student record in the system.
            </p>
          </div>

          <Link
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700"
            to="/students/add"
          >
            <FiPlus aria-hidden="true" />
            Add Student
          </Link>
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

            <label className="flex h-11 w-full items-center gap-2 rounded-lg border border-slate-300 px-3 text-slate-500 transition focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-50 lg:max-w-sm">
              <FiSearch aria-hidden="true" />
              <span className="sr-only">Search students by name</span>
              <input
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by student name"
                type="search"
                value={searchTerm}
              />
            </label>
          </div>

          <div className="grid gap-3 border-b border-slate-200 bg-slate-50 p-5 md:grid-cols-3">
            <label className="space-y-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <FiFilter aria-hidden="true" />
                Department
              </span>
              <select
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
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
                Semester
              </span>
              <select
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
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
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                onChange={(event) => setSortOrder(event.target.value)}
                value={sortOrder}
              >
                <option value="az">A to Z</option>
                <option value="za">Z to A</option>
              </select>
            </label>
          </div>

          <StudentTable
            students={visibleStudents}
            onDelete={setStudentToDelete}
          />

          {visibleStudents.length === 0 && (
            <div className="p-8 text-center">
              <p className="font-semibold text-slate-950">
                No students found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filter options.
              </p>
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
