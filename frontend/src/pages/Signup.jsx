import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signupUser } from '../services/auth'

export default function Signup() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const response = await signupUser({ email, password, full_name: fullName })
    if (response?.email) {
      navigate('/login')
    } else {
      setError(response?.detail || 'Unable to register')
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-12">
      <div className="w-full rounded-3xl border border-slate-800 bg-slate-950/95 p-10 shadow-2xl shadow-slate-900/40">
        <h2 className="text-3xl font-semibold text-white">Create an account</h2>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm text-slate-400">Full Name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-4 py-3" required />
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-400">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3" type="email" required />
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-400">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3" type="password" required />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" className="w-full rounded-full bg-accent px-5 py-3 font-semibold text-slate-950">Sign up</button>
        </form>
        <p className="mt-6 text-sm text-slate-500">Already have an account? <Link className="text-accent" to="/login">Log in</Link></p>
      </div>
    </div>
  )
}
