import { useState } from 'react'
import { FiSave } from 'react-icons/fi'

const emptyStudent = {
  profilePhoto: '',
  fullName: '',
  registrationNumber: '',
  rollNumber: '',
  email: '',
  phoneNumber: '',
  gender: '',
  dateOfBirth: '',
  department: '',
  semester: '',
  status: 'Active',
  address: '',
}

const departments = [
  'Computer Science',
  'Electronics',
  'Mechanical',
  'Civil',
  'Information Technology',
]

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th']

function StudentForm({ initialValues = emptyStudent, onSubmit, submitLabel }) {
  const [formData, setFormData] = useState({ ...emptyStudent, ...initialValues })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formData)
  }

  return (
    <form
      className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">
            Profile Photo URL
          </span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="profilePhoto"
            onChange={handleChange}
            placeholder="https://example.com/photo.jpg"
            type="url"
            value={formData.profilePhoto}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Full Name
          </span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="fullName"
            onChange={handleChange}
            placeholder="Enter full name"
            required
            type="text"
            value={formData.fullName}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Email</span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="email"
            onChange={handleChange}
            placeholder="student@example.com"
            required
            type="email"
            value={formData.email}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Registration Number
          </span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="registrationNumber"
            onChange={handleChange}
            placeholder="REG2026006"
            required
            type="text"
            value={formData.registrationNumber}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Roll Number
          </span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="rollNumber"
            onChange={handleChange}
            placeholder="CS-150"
            required
            type="text"
            value={formData.rollNumber}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Phone Number
          </span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="phoneNumber"
            onChange={handleChange}
            placeholder="+91 98765 43210"
            required
            type="tel"
            value={formData.phoneNumber}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Gender</span>
          <select
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="gender"
            onChange={handleChange}
            required
            value={formData.gender}
          >
            <option value="">Select gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Date of Birth
          </span>
          <input
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="dateOfBirth"
            onChange={handleChange}
            required
            type="date"
            value={formData.dateOfBirth}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Department
          </span>
          <select
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="department"
            onChange={handleChange}
            required
            value={formData.department}
          >
            <option value="">Select department</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Semester</span>
          <select
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="semester"
            onChange={handleChange}
            required
            value={formData.semester}
          >
            <option value="">Select semester</option>
            {semesters.map((semester) => (
              <option key={semester} value={semester}>
                {semester}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-slate-700">
            Student Status
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {['Active', 'Inactive'].map((status) => (
              <label
                className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold transition ${
                  formData.status === status
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                    : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                }`}
                key={status}
              >
                <input
                  className="sr-only"
                  checked={formData.status === status}
                  name="status"
                  onChange={handleChange}
                  type="radio"
                  value={status}
                />
                {status}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Address</span>
          <textarea
            className="min-h-28 w-full resize-y rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            name="address"
            onChange={handleChange}
            placeholder="Enter full address"
            required
            value={formData.address}
          />
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm shadow-emerald-100 transition hover:bg-emerald-700"
          type="submit"
        >
          <FiSave aria-hidden="true" />
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export default StudentForm
