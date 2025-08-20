import { useState } from 'react'
import { api } from '../lib/api'
import { useNavigate } from 'react-router-dom'

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const path = mode === 'login' ? '/auth/login' : '/auth/signup'
    const payload = mode === 'login' ? { email, password } : { name, email, password }
    const res = await api.post(path, payload)
    localStorage.setItem('token', res.data.token)
    navigate('/')
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded shadow p-6">
      <div className="flex gap-4 mb-4">
        <button className={`px-3 py-1 rounded ${mode==='login'?'bg-indigo-600 text-white':'bg-gray-100'}`} onClick={() => setMode('login')}>Login</button>
        <button className={`px-3 py-1 rounded ${mode==='signup'?'bg-indigo-600 text-white':'bg-gray-100'}`} onClick={() => setMode('signup')}>Signup</button>
      </div>
      <form onSubmit={submit} className="space-y-3">
        {mode==='signup' && (
          <input className="w-full border rounded px-3 py-2" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
        )}
        <input className="w-full border rounded px-3 py-2" placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="w-full bg-indigo-600 text-white rounded py-2">{mode==='login'?'Login':'Create account'}</button>
      </form>
    </div>
  )
}

