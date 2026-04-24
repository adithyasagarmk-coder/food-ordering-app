import React from 'react'
import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Welcome from './pages/welcome.jsx'
import Home from './pages/home.jsx'
import Cart from './pages/cart.jsx'
import Checkout from './pages/checkout.jsx'
import Signup from './pages/signup.jsx'
import Login from './pages/login.jsx'
import Logout from './pages/logout.jsx'
import FoodDetail from './pages/foodDetail.jsx'
import AddProduct from './pages/addProduct.jsx'
import { useCart } from './state/CartContext.jsx'
import { useAuth } from './state/AuthContext.jsx'

function App() {
  const { count } = useCart()
  const { user } = useAuth()
  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="header-container" style={{ maxWidth: 1000, margin: '0 auto', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ background: 'var(--primary)', color: 'white', width: 36, height: 36, borderRadius: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 900, fontSize: 20 }}>A</div>
          <h2 style={{ margin: 0, fontWeight: 700, color: 'var(--primary)', letterSpacing: '-0.5px' }}>Food Ordering</h2>
        </div>
        <nav style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <NavLink to="/" style={({isActive}) => ({ textDecoration: 'none', fontWeight: 500, color: isActive ? 'var(--primary)' : 'var(--text-muted)' })}>Welcome</NavLink>
          <NavLink to="/home" style={({isActive}) => ({ textDecoration: 'none', fontWeight: 500, color: isActive ? 'var(--primary)' : 'var(--text-muted)' })}>Browse</NavLink>
          <NavLink to="/cart" style={({isActive}) => ({ 
            textDecoration: 'none', 
            fontWeight: 500, 
            color: isActive ? 'var(--primary)' : 'var(--text-muted)',
            position: 'relative'
          })}>
            Cart
            {count > 0 && <span style={{ 
              position: 'absolute', top: -8, right: -12, 
              background: 'var(--primary)', color: 'white', 
              borderRadius: '50%', padding: '2px 6px', fontSize: 10 
            }}>{count}</span>}
          </NavLink>
          {user ? (
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
               {user.is_staff && (
                <NavLink to="/add-product" style={({isActive}) => ({ textDecoration: 'none', color: 'var(--primary)', fontWeight: 'bold' })}>+ Add</NavLink>
              )}
              <NavLink to="/logout" style={{ textDecoration: 'none', color: 'var(--text-muted)' }}>Logout</NavLink>
            </div>
          ) : (
            <NavLink to="/login" style={{ textDecoration: 'none', color: 'var(--text-muted)' }}>Login</NavLink>
          )}
        </nav>
      </header>

      <div className="main-content" style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/home" element={user ? <Home /> : <Navigate to="/login" replace />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/food/:id" element={<FoodDetail />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
