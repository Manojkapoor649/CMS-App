import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

type UserRole = 'admin' | 'manager' | 'user'

const demoUsers: Record<string, UserRole> = {
  'admin@cms.com': 'admin',
  'manager@cms.com': 'manager',
  'user@cms.com': 'user',
}

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const role = demoUsers[email.toLowerCase()]
    if (role && password === 'password') {
      localStorage.setItem('cms-user', JSON.stringify({ role, email }))
      navigate('/dashboard')
      return
    }

    setError('Invalid credentials. Use one of the demo emails with password.')
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl items-center justify-center px-4 py-8">
      <div className="w-full rounded-[2rem] bg-white p-10 shadow-xl shadow-slate-200">
        <h1 className="text-3xl font-semibold text-slate-900">Welcome back</h1>
        <p className="mt-2 text-slate-500">Log in with a demo account to open the CMS dashboard.</p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-6">
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-slate-900"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@cms.com"
              type="email"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Password
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-slate-900"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
            />
          </label>

          {error && <p className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-700">{error}</p>}

          <button className="rounded-2xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-700">
            Login
          </button>
        </form>

        <div className="mt-8 rounded-3xl bg-slate-50 p-5 text-sm text-slate-600">
          <div className="font-semibold text-slate-800">Demo accounts</div>
          <ul className="mt-3 space-y-2">
            <li>admin@cms.com / password</li>
            <li>manager@cms.com / password</li>
            <li>user@cms.com / password</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
