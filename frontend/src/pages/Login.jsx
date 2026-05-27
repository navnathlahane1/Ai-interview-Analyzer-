import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../services/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const response = await loginUser(email, password)
    if (response?.access_token) {
      localStorage.setItem('access_token', response.access_token)
      navigate('/dashboard')
    } else {
      setError(response?.detail || 'Unable to authenticate')
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-12">
      <div className="w-full rounded-3xl border border-slate-800 bg-slate-950/95 p-10 shadow-2xl shadow-slate-900/40">
        <h2 className="text-3xl font-semibold text-white">Log in to your dashboard</h2>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm text-slate-400">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3" type="email" required />
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-400">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3" type="password" required />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" className="w-full rounded-full bg-accent px-5 py-3 font-semibold text-slate-950">Continue</button>
        </form>
        <p className="mt-6 text-sm text-slate-500">New here? <Link className="text-accent" to="/signup">Create an account</Link></p>
      </div>
    </div>
  )
}
