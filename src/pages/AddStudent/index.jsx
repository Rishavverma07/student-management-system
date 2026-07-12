import { useNavigate } from 'react-router-dom'
import StudentForm from '../../components/StudentForm'
import useStudents from '../../hooks/useStudents'
import useToast from '../../hooks/useToast'

function AddStudent() {
  const navigate = useNavigate()
  const { addStudent } = useStudents()
  const { showToast } = useToast()

  const handleAddStudent = (studentData) => {
    addStudent(studentData)
    showToast('Student added successfully')
    navigate('/students')
  }

  return (
    <main className="space-y-6">
      <section>
        <p className="text-sm font-medium text-emerald-700">
          Student Management
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
          Add Student
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Fill in the student details below. Later, this submit handler can send
          the same data to an API.
        </p>
      </section>

      <StudentForm onSubmit={handleAddStudent} submitLabel="Save Student" />
    </main>
  )
}

export default AddStudent
