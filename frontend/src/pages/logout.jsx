import React, { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

function Logout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [done, setDone] = useState(false)

  useEffect(() => {
    logout()
    setDone(true)
    const t = setTimeout(() => navigate('/'), 800)
    return () => clearTimeout(t)
  }, [logout, navigate])

  return (
    <main style={{ padding: 32, fontFamily: 'system-ui, Arial', maxWidth: 520, margin: '24px auto', textAlign: 'center' }}>
      <h1>Logging out</h1>
      {done ? <p>You have been logged out.</p> : <p>Signing you out…</p>}
      <p>
        <Link to="/login">Go to Login</Link>
      </p>
    </main>
  )
}

export default Logout
