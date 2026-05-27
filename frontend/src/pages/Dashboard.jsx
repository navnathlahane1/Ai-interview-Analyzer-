import { useEffect, useState } from 'react'
import { fetchDashboard } from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchDashboard().then(setDashboard)
  }, [])

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold">Interview Analytics</h1>
          <p className="text-slate-400">Track your latest AI scorecard, confidence timeline, and performance insights.</p>
        </div>
        <button className="rounded-full bg-accent px-6 py-3 text-slate-950" onClick={() => navigate('/interview')}>New Interview</button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Interviews</p>
          <p className="mt-4 text-4xl font-semibold text-white">{dashboard?.total_interviews || 0}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Latest score</p>
          <p className="mt-4 text-4xl font-semibold text-white">{dashboard?.latest_score || 0}%</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Recommendation</p>
          <p className="mt-4 text-white">{dashboard?.recommendation || 'Complete an interview to see feedback.'}</p>
        </div>
      </div>
    </main>
  )
}
