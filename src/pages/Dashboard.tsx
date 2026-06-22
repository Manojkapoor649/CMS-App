import { useEffect, useState } from 'react'

type Stat = {
  label: string
  value: number
}

const stats: Stat[] = [
  { label: 'Total Products', value: 128 },
  { label: 'In Stock', value: 94 },
  { label: 'Low Stock', value: 12 },
  { label: 'Pending Orders', value: 7 },
]

type User = {
  role: string
  email: string
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('cms-user')
    if (stored) setUser(JSON.parse(stored))
  }, [])

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Welcome back, {user?.email || 'Guest'}</h1>
          </div>
          <div className="rounded-3xl bg-slate-50 px-6 py-4 text-slate-700">
            Role: <span className="font-semibold text-slate-900">{user?.role || 'visitor'}</span>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-[2rem] bg-slate-900 p-6 text-white shadow-xl">
            <p className="text-sm text-slate-300">{stat.label}</p>
            <p className="mt-4 text-3xl font-semibold">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200">
        <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
        <ul className="mt-6 space-y-3 text-slate-600">
          <li className="rounded-3xl bg-slate-50 p-4">New product added: Office Chair</li>
          <li className="rounded-3xl bg-slate-50 p-4">Inventory updated for Laptop stock</li>
          <li className="rounded-3xl bg-slate-50 p-4">Product search filter applied</li>
          <li className="rounded-3xl bg-slate-50 p-4">Role-based access validated</li>
        </ul>
      </section>
    </div>
  )
}
