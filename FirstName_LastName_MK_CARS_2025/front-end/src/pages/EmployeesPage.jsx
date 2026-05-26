import { useEffect, useMemo, useState } from 'react'
import api from '../api'

const emptyEmployee = {
  PostID: '',
  FirstName: '',
  LastName: '',
  Gender: 'Male',
  DateOfBirth: '',
  Email: '',
  PhoneNumber: '',
  HireDate: '',
  Status: 'Active',
  Department: '',
  Address: '',
}

const fields = [
  { key: 'FirstName', label: 'First Name', required: true },
  { key: 'LastName', label: 'Last Name', required: true },
  { key: 'Gender', label: 'Gender' },
  { key: 'DateOfBirth', label: 'Date of Birth', type: 'date' },
  { key: 'Email', label: 'Email', type: 'email' },
  { key: 'PhoneNumber', label: 'Phone' },
  { key: 'Department', label: 'Department' },
  { key: 'HireDate', label: 'Hire Date', type: 'date' },
  { key: 'Address', label: 'Address' },
]

const statusOptions = ['Active', 'Inactive', 'On Leave']

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([])
  const [positions, setPositions] = useState([])
  const [form, setForm] = useState(emptyEmployee)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  const formTitle = useMemo(() => (editingId ? 'Update Employee' : 'Register Employee'), [editingId])

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    const [employeesRes, postsRes] = await Promise.all([
      api.get('/employees'),
      api.get('/posts'),
    ])
    setEmployees(employeesRes.data)
    setPositions(postsRes.data)
    if (!editingId && postsRes.data[0]) {
      setForm((prev) => ({ ...prev, PostID: String(postsRes.data[0].PostID) }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      if (editingId) {
        await api.put(`/employees/${editingId}`, form)
        setMessage('Employee updated.')
      } else {
        await api.post('/employees', form)
        setMessage('Employee created.')
      }
      setForm({ ...emptyEmployee, PostID: positions[0] ? String(positions[0].PostID) : '' })
      setEditingId(null)
      await loadData()
    } catch (error) {
      const detail = error.response?.data?.error
      setMessage(
        detail
          ? `${error.response?.data?.message || 'Operation failed.'} (${detail})`
          : error.response?.data?.message || 'Operation failed.'
      )
    }
  }

  function handleEdit(employee) {
    setEditingId(employee.EmployeeID)
    setForm({
      PostID: employee.PostID ? String(employee.PostID) : '',
      FirstName: employee.FirstName ?? '',
      LastName: employee.LastName ?? '',
      Gender: employee.Gender ?? 'Male',
      DateOfBirth: employee.DateOfBirth ? employee.DateOfBirth.slice(0, 10) : '',
      Email: employee.Email ?? '',
      PhoneNumber: employee.PhoneNumber ?? '',
      HireDate: employee.HireDate ? employee.HireDate.slice(0, 10) : '',
      Status: employee.Status ?? 'Active',
      Department: employee.Department ?? '',
      Address: employee.Address ?? '',
    })
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this employee?')) return
    await api.delete(`/employees/${id}`)
    setMessage('Employee deleted.')
    await loadData()
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold text-slate-800">Employees</h2>
        <p className="text-slate-600 text-sm mt-1">Register and manage company employees.</p>
      </div>

      <section className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">{formTitle}</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-slate-600">Position (Post)</span>
            <select
              className="border rounded-md px-3 py-2"
              value={form.PostID}
              onChange={(e) => setForm({ ...form, PostID: e.target.value })}
              required
            >
              <option value="">Select position</option>
              {positions.map((p) => (
                <option key={p.PostID} value={p.PostID}>
                  {p.PostName}
                </option>
              ))}
            </select>
          </label>

          {fields.map(({ key, label, type, required }) => (
            <label key={key} className="flex flex-col gap-1 text-sm">
              <span className="text-slate-600">{label}</span>
              <input
                className="border rounded-md px-3 py-2"
                type={type || 'text'}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                required={required}
              />
            </label>
          ))}

          <label className="flex flex-col gap-1 text-sm">
            <span className="text-slate-600">Status</span>
            <select
              className="border rounded-md px-3 py-2"
              value={form.Status}
              onChange={(e) => setForm({ ...form, Status: e.target.value })}
              required
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <div className="md:col-span-2 flex gap-2">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
              {formTitle}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null)
                  setForm({ ...emptyEmployee, PostID: positions[0] ? String(positions[0].PostID) : '' })
                }}
                className="bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-md"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        {message && <p className="mt-3 text-sm text-slate-700">{message}</p>}
      </section>

      <section className="bg-white rounded-lg shadow p-6 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2 pr-3">ID</th>
              <th className="py-2 pr-3">Name</th>
              <th className="py-2 pr-3">Post</th>
              <th className="py-2 pr-3">Department</th>
              <th className="py-2 pr-3">Status</th>
              <th className="py-2 pr-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.EmployeeID} className="border-b">
                <td className="py-2 pr-3">{employee.EmployeeID}</td>
                <td className="py-2 pr-3">
                  {employee.FirstName} {employee.LastName}
                </td>
                <td className="py-2 pr-3">{employee.PostName || '—'}</td>
                <td className="py-2 pr-3">{employee.Department}</td>
                <td className="py-2 pr-3">{employee.Status}</td>
                <td className="py-2 pr-3 space-x-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(employee)}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(employee.EmployeeID)}
                    className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
