import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ employees: 0, positions: 0, active: 0 })

  useEffect(() => {
    loadStats()
  }, [])

  async function loadStats() {
    const [employeesRes, postsRes] = await Promise.all([
      api.get('/employees'),
      api.get('/posts'),
    ])
    const employees = employeesRes.data
    setStats({
      employees: employees.length,
      positions: postsRes.data.length,
      active: employees.filter((e) => e.Status === 'Active').length,
    })
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold text-slate-800">Dashboard</h2>
        <p className="text-slate-600 mt-1">Welcome back, {user?.name}.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-sm text-slate-500">Total Employees</p>
          <p className="text-3xl font-bold text-slate-800 mt-1">{stats.employees}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-sm text-slate-500">Active Employees</p>
          <p className="text-3xl font-bold text-green-600 mt-1">{stats.active}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-sm text-slate-500">Positions</p>
          <p className="text-3xl font-bold text-blue-600 mt-1">{stats.positions}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 flex flex-wrap gap-3">
        <Link to="/employees" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm">
          Manage Employees
        </Link>
        <Link to="/positions" className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-md text-sm">
          Manage Positions
        </Link>
      </div>
    </div>
  )
}
