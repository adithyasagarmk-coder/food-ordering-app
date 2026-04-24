import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('auth_user')
      if (raw) setUser(JSON.parse(raw))
    } catch {}
  }, [])

  const token = localStorage.getItem('auth_token')

  useEffect(() => {
    try {
      if (user) localStorage.setItem('auth_user', JSON.stringify(user))
      else localStorage.removeItem('auth_user')
    } catch {}
  }, [user])

  const value = useMemo(() => ({
    user,
    token,
    login: async ({ username, password }) => {
      if (!username || !password) throw new Error('Username and password required')
      const res = await fetch('http://localhost:8000/api/token/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      if (!res.ok) throw new Error('Login failed. Check your credentials.')
      const data = await res.json()
      localStorage.setItem('auth_token', data.access)
      
      const meRes = await fetch('http://localhost:8000/api/me/', {
        headers: { 'Authorization': `Bearer ${data.access}` }
      })
      if (!meRes.ok) throw new Error('Could not load user profile')
      const meData = await meRes.json()
      setUser(meData)
      return true
    },
    signup: async ({ name, email, password }) => {
      if (!name || !email || !password) throw new Error('All fields required')
      const res = await fetch('http://localhost:8000/api/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: name, email, password })
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || 'Signup failed')
      }
      const data = await res.json()
      setUser({ name: data.username, email: data.email })
      return true
    },
    logout: () => {
      setUser(null)
      localStorage.removeItem('auth_user')
      localStorage.removeItem('auth_token')
    }
  }), [user, token])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
