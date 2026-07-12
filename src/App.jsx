import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import AddStudent from './pages/AddStudent'
import Dashboard from './pages/Dashboard'
import EditStudent from './pages/EditStudent'
import NotFound from './pages/NotFound'
import StudentDetails from './pages/StudentDetails'
import Students from './pages/Students'

function App() {
  return (
    <>
      <Navbar />
      <div className="min-h-[calc(100vh-4rem)] bg-slate-50">
        <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 sm:px-6 lg:px-8">
          <Sidebar />
          <div className="min-w-0 flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Navigate to="/" replace />} />
              <Route path="/students" element={<Students />} />
              <Route path="/students/add" element={<AddStudent />} />
              <Route path="/students/:studentId" element={<StudentDetails />} />
              <Route path="/students/:studentId/edit" element={<EditStudent />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default App
