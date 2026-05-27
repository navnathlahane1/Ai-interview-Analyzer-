import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-10 shadow-2xl shadow-slate-900/30 backdrop-blur-lg">
        <h1 className="text-4xl font-semibold text-white">AI Interview Performance Analyzer</h1>
        <p className="mt-4 max-w-2xl text-slate-300">Analyze interview recordings and live sessions with voice, facial emotion and NLP intelligence. Get action-oriented feedback, scorecards, and an AI-powered improvement roadmap.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/signup" className="rounded-full bg-accent px-6 py-3 font-semibold text-slate-950">Sign Up</Link>
          <Link to="/login" className="rounded-full border border-slate-700 px-6 py-3 text-slate-200">Log In</Link>
        </div>
      </div>
    </main>
  )
}
