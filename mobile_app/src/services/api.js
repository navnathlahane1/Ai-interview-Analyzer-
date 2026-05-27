import axios from 'axios'
import * as SecureStore from 'expo-secure-store'

const API_BASE = 'https://your-railway-backend-url.com/api'

const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    Accept: 'application/json',
  },
})

apiClient.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export async function loginUser(email, password) {
  const form = new FormData()
  form.append('username', email)
  form.append('password', password)
  const response = await apiClient.post('/login', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export async function signupUser(payload) {
  const form = new FormData()
  form.append('email', payload.email)
  form.append('password', payload.password)
  form.append('full_name', payload.full_name)
  const response = await apiClient.post('/signup', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export async function uploadVideo({ title, language, videoFile }) {
  const form = new FormData()
  form.append('title', title)
  form.append('language', language)
  form.append('video_file', {
    uri: videoFile.uri,
    type: videoFile.mimeType || 'video/mp4',
    name: videoFile.name,
  })
  const response = await apiClient.post('/upload-video', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export async function fetchHistory() {
  const response = await apiClient.get('/history')
  return response.data
}
