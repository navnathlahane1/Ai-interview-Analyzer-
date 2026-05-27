import axios from 'axios'

const AUTH_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export async function loginUser(email, password) {
  try {
    const response = await axios.post(`${AUTH_BASE}/auth/token`, new URLSearchParams({ username: email, password }), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })
    return response.data
  } catch (error) {
    return error.response?.data || { detail: 'Network error' }
  }
}

export async function signupUser(payload) {
  try {
    const response = await axios.post(`${AUTH_BASE}/auth/signup`, payload)
    return response.data
  } catch (error) {
    return error.response?.data || { detail: 'Network error' }
  }
}
