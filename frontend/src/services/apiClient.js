import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.blockvote.local/v1',
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('blockvote_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export function fakeResponse(payload, delay = 260) {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve({ data: payload }), delay)
  })
}
