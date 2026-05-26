import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navLinkClass = ({ isActive }) =>
  `px-4 py-2 text-sm font-medium rounded-md transition-colors ${
    isActive ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100'
  }`

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 min-h-16 py-3">
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-lg font-semibold text-slate-800">MK Cars HR</h1>
                <p className="text-xs text-slate-500 hidden sm:block">
                  {user?.name} ({user?.username})
                </p>
              </div>

              <nav className="flex items-center gap-1">
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/employees" className={navLinkClass}>
                  Employees
                </NavLink>
                <NavLink to="/positions" className={navLinkClass}>
                  Positions
                </NavLink>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 sm:hidden">
                {user?.username}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-md text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  )
}
