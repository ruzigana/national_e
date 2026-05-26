import { useEffect, useState } from 'react'
import api from '../api'

export default function PositionsPage() {
  const [positions, setPositions] = useState([])
  const [postName, setPostName] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadPositions()
  }, [])

  async function loadPositions() {
    const response = await api.get('/posts')
    setPositions(response.data)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      if (editingId) {
        await api.put(`/posts/${editingId}`, { PostName: postName })
        setMessage('Position updated.')
      } else {
        await api.post('/posts', { PostName: postName })
        setMessage('Position created.')
      }
      setPostName('')
      setEditingId(null)
      await loadPositions()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Operation failed.')
    }
  }

  function handleEdit(position) {
    setEditingId(position.PostID)
    setPostName(position.PostName)
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this position?')) return
    try {
      await api.delete(`/posts/${id}`)
      setMessage('Position deleted.')
      await loadPositions()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Delete failed.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold text-slate-800">Positions</h2>
        <p className="text-slate-600 text-sm mt-1">Add and manage job posts (mk_post).</p>
      </div>

      <section className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">{editingId ? 'Update Position' : 'Add Position'}</h3>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            className="flex-1 border rounded-md px-3 py-2"
            placeholder="Position name (e.g. Sales Officer)"
            value={postName}
            onChange={(e) => setPostName(e.target.value)}
            required
          />
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
              {editingId ? 'Update' : 'Add'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null)
                  setPostName('')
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
              <th className="py-2 pr-3">Position Name</th>
              <th className="py-2 pr-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position) => (
              <tr key={position.PostID} className="border-b">
                <td className="py-2 pr-3">{position.PostID}</td>
                <td className="py-2 pr-3">{position.PostName}</td>
                <td className="py-2 pr-3 space-x-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(position)}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(position.PostID)}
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
