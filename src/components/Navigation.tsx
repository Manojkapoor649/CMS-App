import { NavLink } from 'react-router-dom'

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'block rounded-2xl bg-slate-900 px-5 py-3 text-white shadow-sm'
    : 'block rounded-2xl px-5 py-3 text-slate-300 hover:bg-slate-800 hover:text-white transition'

export default function Navigation() {
  return (
    <aside className="hidden w-72 shrink-0 bg-slate-900 p-8 text-slate-200 lg:block">
      <div className="mb-10 text-2xl font-semibold text-white">
        CMS System
      </div>
      <nav className="space-y-2">
        <NavLink to="/dashboard" className={navClass}>
          Dashboard
        </NavLink>
        <NavLink to="/products" className={navClass}>
          Product Management
        </NavLink>
        <NavLink to="/inventory" className={navClass}>
          Inventory Management
        </NavLink>
        <NavLink to="/login" className={navClass}>
          Logout
        </NavLink>
      </nav>
    </aside>
  )
}
