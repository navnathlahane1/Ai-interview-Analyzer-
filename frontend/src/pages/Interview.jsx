import { useState } from 'react'
import { uploadInterview } from '../services/interview'

export default function Interview() {
  const [title, setTitle] = useState('Full-stack interview review')
  const [language, setLanguage] = useState('en')
  const [audio, setAudio] = useState(null)
  const [video, setVideo] = useState(null)
  const [message, setMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const response = await uploadInterview({ title, language, audio, video })
    if (response?.id) {
      setMessage('Upload succeeded. Score: ' + response.overall_score)
    } else {
      setMessage('Failed to upload interview.')
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8">
        <h2 className="text-3xl font-semibold">Upload Interview Recording</h2>
        <p className="mt-3 text-slate-400">Submit audio or video files for transcription, emotion detection, and scoring.</p>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm text-slate-300">Interview Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-2 w-full px-4 py-3" required />
          </div>
          <div>
            <label className="block text-sm text-slate-300">Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} className="mt-2 w-full px-4 py-3">
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-300">Audio File</label>
            <input type="file" accept="audio/*" onChange={(e) => setAudio(e.target.files[0])} className="mt-2 w-full" />
          </div>
          <div>
            <label className="block text-sm text-slate-300">Video File</label>
            <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0])} className="mt-2 w-full" />
          </div>
          <button type="submit" className="rounded-full bg-accent px-6 py-3 font-semibold text-slate-950">Submit Interview</button>
          {message && <p className="text-slate-200">{message}</p>}
        </form>
      </div>
    </main>
  )
}
