import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './style.css'
import { CartProvider } from './state/CartContext.jsx'
import { AuthProvider } from './state/AuthContext.jsx'

const root = createRoot(document.getElementById('root'))
root.render(
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>
)
