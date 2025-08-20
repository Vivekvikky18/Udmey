import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'

export const api = {
  get: (path: string, opts?: { requireAuth?: boolean }) => axios.get(BASE_URL + path, { headers: authHeaders(opts) }),
  post: (path: string, data?: any, opts?: { requireAuth?: boolean }) => axios.post(BASE_URL + path, data, { headers: authHeaders(opts) }),
  patch: (path: string, data?: any, opts?: { requireAuth?: boolean }) => axios.patch(BASE_URL + path, data, { headers: authHeaders(opts) }),
  delete: (path: string, opts?: { requireAuth?: boolean }) => axios.delete(BASE_URL + path, { headers: authHeaders(opts) }),
}

function authHeaders(opts?: { requireAuth?: boolean }) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (opts?.requireAuth) {
    const token = localStorage.getItem('token')
    if (token) headers['Authorization'] = `Bearer ${token}`
  }
  return headers
}

