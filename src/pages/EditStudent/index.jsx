import { Link, useNavigate, useParams } from 'react-router-dom'
import StudentForm from '../../components/StudentForm'
import useStudents from '../../hooks/useStudents'
import useToast from '../../hooks/useToast'

function EditStudent() {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const { getStudentById, updateStudent } = useStudents()
  const { showToast } = useToast()
  const selectedStudent = getStudentById(studentId)

  const handleUpdateStudent = (studentData) => {
    updateStudent(studentId, studentData)
    showToast('Student updated successfully')
    navigate('/students')
  }

  if (!selectedStudent) {
    return (
      <main className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-950">
          Student Not Found
        </h1>
        <p className="text-sm text-slate-600">
          The student record you are trying to edit does not exist.
        </p>
        <Link
          className="inline-flex h-10 items-center rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700"
          to="/students"
        >
          Back to Students
        </Link>
      </main>
    )
  }

  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-emerald-700">
          Student Management
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
          Edit Student
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Update the record for {selectedStudent.fullName}. Later, this will
          call an API update endpoint.
        </p>
      </section>

      <StudentForm
        initialValues={selectedStudent}
        onSubmit={handleUpdateStudent}
        submitLabel="Update Student"
      />
    </main>
  )
}

export default EditStudent
