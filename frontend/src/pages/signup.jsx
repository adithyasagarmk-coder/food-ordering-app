import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

function Signup() {
  const { signup, login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signup({ name: username, email, password })
      navigate('/home')
    } catch (err) {
      setError(err.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogleLogin() {
    setError('')
    setLoading(true)
    try {
      // Mock Google Login Flow - Tries logging in, if it fails, it signs up the mock Google user
      await login({ username: 'Google_User', password: 'GooglePassword123!' }).catch(async () => {
        await signup({ name: 'Google_User', email: 'google@mock.test', password: 'GooglePassword123!' })
      })
      navigate('/home')
    } catch(err) {
      setError(err.message || 'Google Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
        .auth-container { display: flex; min-height: calc(100vh - 80px); height: calc(100vh - 80px); font-family: 'Inter', system-ui, -apple-system, sans-serif; background: #fafafc; margin: -20px; overflow: hidden; }
        .auth-left { flex: 1.1; background-image: url('/burger.png'); background-size: cover; background-position: center; position: relative; display: flex; flex-direction: column; justify-content: flex-start; padding: 60px 40px; color: #fff; }
        .auth-hero-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 100%); z-index: 1; }
        .auth-left-content { position: relative; z-index: 2; max-width: 480px; margin-top: 20px; padding-left: 20px; }
        .auth-hero-title { font-size: 3.5rem; font-weight: 700; margin: 0 0 16px 0; letter-spacing: 0.5px; text-shadow: 0 2px 10px rgba(0,0,0,0.3); }
        .auth-hero-subtitle { font-size: 1.15rem; line-height: 1.6; margin: 0; opacity: 0.95; font-weight: 400; text-shadow: 0 2px 8px rgba(0,0,0,0.3); }
        
        .auth-right { flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 40px; background-color: #fafafc; }
        .auth-form-container { width: 100%; max-width: 360px; display: flex; flex-direction: column; align-items: center; padding-bottom: 40px; }
        
        .auth-brand { font-size: 1.8rem; font-weight: 800; color: #111; margin-bottom: 30px; letter-spacing: -0.5px; text-align: center; }
        .auth-title { font-size: 1.8rem; font-weight: 700; color: #dc2626; margin-bottom: 24px; text-align: left; width: 100%; letter-spacing: -0.3px; }
        
        .auth-error { background: #fee2e2; color: #ef4444; padding: 12px; border-radius: 8px; margin-bottom: 20px; font-size: 0.9rem; width: 100%; box-sizing: border-box; text-align: center; border: 1px solid #fca5a5; }
        .auth-form { display: flex; flex-direction: column; gap: 16px; width: 100%; }
        
        .auth-input { width: 100%; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb; font-size: 1rem; outline: none; background: #f3f4f6; box-sizing: border-box; text-align: center; transition: all 0.2s ease; font-family: inherit; color: #374151; box-shadow: inset 0 1px 2px rgba(0,0,0,0.02); }
        .auth-input:focus { border-color: #dc2626; background: #fff; box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1); }
        .auth-input::placeholder { color: #6b7280; font-weight: 400; }
        
        .auth-button { padding: 16px; background-color: #e53935; color: white; font-size: 1.05rem; font-weight: 600; border: none; border-radius: 8px; cursor: pointer; margin-top: 10px; transition: all 0.2s ease; width: 100%; font-family: inherit; box-shadow: 0 4px 12px rgba(229, 57, 53, 0.25); }
        .auth-button:hover:not(:disabled) { background-color: #d32f2f; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(229, 57, 53, 0.35); }
        .auth-button:disabled { opacity: 0.7; cursor: not-allowed; }
        
        .auth-footer { margin-top: 28px; text-align: center; color: #111; font-size: 0.95rem; font-weight: 400; }
        .auth-link { color: #dc2626; text-decoration: none; margin-left: 6px; font-weight: 400; }
        .auth-link:hover { text-decoration: underline; }
        
        .social-buttons { display: flex; justify-content: center; gap: 40px; margin-top: 36px; }
        .social-btn { width: 56px; height: 56px; border-radius: 50%; background: #fff; display: flex; align-items: center; justify-content: center; border: none; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.08); transition: all 0.2s ease; padding: 0; }
        .social-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,0.12); }
        
        @media (max-width: 900px) {
          .auth-container { flex-direction: column; height: auto; margin: -20px; overflow: visible; }
          .auth-left { min-height: 500px; padding: 40px 20px; text-align: center; align-items: center; justify-content: flex-start; }
          .auth-left-content { padding-left: 0; margin-top: 40px; }
          .auth-right { padding: 40px 20px; }
        }
      `}</style>
      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-hero-overlay"></div>
          <div className="auth-left-content">
            <h1 className="auth-hero-title">Welcome Back !</h1>
            <p className="auth-hero-subtitle">
              Indulge your taste buds at Food Ordering App, where every flavor tells a delicious story. Welcome to a culinary journey like no other!
            </p>
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-form-container">
            <div className="auth-brand">Food Ordering App</div>
            <h2 className="auth-title">Create Account</h2>
            
            {error && <div className="auth-error">{error}</div>}
            
            <form onSubmit={onSubmit} className="auth-form">
              <input 
                type="text" 
                value={username} 
                onChange={e => setUsername(e.target.value)} 
                required 
                className="auth-input"
                placeholder="User name"
              />
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                required 
                className="auth-input"
                placeholder="email"
              />
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
                className="auth-input"
                placeholder="Password"
              />
              <button type="submit" disabled={loading} className="auth-button">
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
            
            <p className="auth-footer">
              Already have an account <Link to="/login" className="auth-link">login</Link>
            </p>

            <div className="social-buttons">
              <button 
                className="social-btn" 
                type="button" 
                aria-label="Sign in with Google"
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.52 12.274C23.52 11.422 23.4436 10.603 23.3018 9.81604H12.24V14.46H18.5673C18.2945 15.969 17.4436 17.258 16.1455 18.131V21.144H19.9418C22.1673 19.096 23.52 15.98 23.52 12.274Z" fill="#4285F4"/>
                  <path d="M12.24 23.76C15.4145 23.76 18.0982 22.71 20.0182 20.941L16.2218 17.928C15.1527 18.644 13.8109 19.081 12.24 19.081C9.20727 19.081 6.63273 17.034 5.69455 14.281H1.77818V17.319C3.70909 21.156 7.64727 23.76 12.24 23.76Z" fill="#34A853"/>
                  <path d="M5.69455 14.281C5.45455 13.565 5.31273 12.793 5.31273 12.001C5.31273 11.209 5.45455 10.437 5.69455 9.72105V6.68304H1.77818C0.981818 8.26904 0.523636 10.084 0.523636 12.001C0.523636 13.918 0.981818 15.733 1.77818 17.319L3.92727 15.65C4.30909 15.352 4.90909 14.939 5.69455 14.281Z" fill="#FBBC05"/>
                  <path d="M12.24 4.91895C13.9745 4.91895 15.5236 5.51695 16.7455 6.68695L20.0836 3.34895C18.0873 1.48795 15.4036 0.239952 12.24 0.239952C7.64727 0.239952 3.70909 2.84395 1.77818 6.68305L5.69455 9.72105C6.63273 6.96805 9.20727 4.91895 12.24 4.91895Z" fill="#EA4335"/>
                </svg>
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </>
  )
}

export default Signup
