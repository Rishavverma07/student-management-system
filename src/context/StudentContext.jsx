import { createContext, useState } from 'react'
import { students as initialStudents } from '../data/students'

export const StudentContext = createContext(null)

function StudentProvider({ children }) {
  const [students, setStudents] = useState(initialStudents)

  const addStudent = (studentData) => {
    const newStudent = {
      ...studentData,
      id: `stu-${Date.now()}`,
      profilePhoto:
        studentData.profilePhoto || 'https://i.pravatar.cc/160?img=68',
      status: studentData.status || 'Active',
    }

    setStudents((currentStudents) => [newStudent, ...currentStudents])
  }

  const updateStudent = (studentId, studentData) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === studentId
          ? {
              ...student,
              ...studentData,
              profilePhoto:
                studentData.profilePhoto || 'https://i.pravatar.cc/160?img=68',
            }
          : student,
      ),
    )
  }

  const deleteStudent = (studentId) => {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId),
    )
  }

  const toggleStudentStatus = (studentId) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === studentId
          ? {
              ...student,
              status: student.status === 'Active' ? 'Inactive' : 'Active',
            }
          : student,
      ),
    )
  }

  const setAllStudentStatus = (status) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) => ({
        ...student,
        status,
      })),
    )
  }

  const getStudentById = (studentId) =>
    students.find((student) => student.id === studentId)

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        updateStudent,
        deleteStudent,
        toggleStudentStatus,
        setAllStudentStatus,
        getStudentById,
      }}
    >
      {children}
    </StudentContext.Provider>
  )
}

export default StudentProvider
