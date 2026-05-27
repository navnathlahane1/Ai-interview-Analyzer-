import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Interview from './pages/Interview'

function App() {
  const token = localStorage.getItem('access_token')

  return (
    <div className="min-h-screen bg-background text-white">
      <Routes>
        <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/interview" element={token ? <Interview /> : <Navigate to="/login" />} />
      </Routes>
    </div>
  )
}

export default App
