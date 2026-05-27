import { apiClient } from './api'

export async function uploadInterview({ title, language, audio, video }) {
  const payload = new FormData()
  payload.append('title', title)
  payload.append('language', language)
  if (audio) payload.append('audio_file', audio)
  if (video) payload.append('video_file', video)

  try {
    const response = await apiClient.post('/interviews/upload', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  } catch (error) {
    return error.response?.data || { detail: 'Upload failed' }
  }
}
