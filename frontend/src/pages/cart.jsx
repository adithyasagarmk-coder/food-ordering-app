import React from 'react'
import { useCart } from '../state/CartContext.jsx'
import { useAuth } from '../state/AuthContext.jsx'
import { Link } from 'react-router-dom'

function Cart() {
  const { state, total, add, decrement, remove, clear } = useCart()
  const items = Object.values(state.items)
  const isEmpty = items.length === 0
  const { user } = useAuth()

  return (
    <main style={{ padding: 32, fontFamily: 'system-ui, Arial', maxWidth: 900, margin: '0 auto' }}>
      <h1>Cart</h1>
      {isEmpty ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map(it => (
            <div key={it.id} style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: 12, alignItems: 'center', border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
              <Link to={`/food/${it.id}`} style={{ display: 'block' }}>
                <img
                  className="img-responsive"
                  style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 6 }}
                  src={it.image_src || it.image_url || 'https://via.placeholder.com/120x80?text=No+Image'}
                  alt={it.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = 'https://via.placeholder.com/120x80?text=Image+Unavailable'
                  }}
                />
              </Link>
              <div>
                <strong>{it.name}</strong>
                <div style={{ color: '#666' }}>₹{Number(it.price).toFixed(2)}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button onClick={() => decrement(it.id)}>-</button>
                <span>{it.quantity}</span>
                <button onClick={() => add(it)}>+</button>
                <button style={{ marginLeft: 8 }} onClick={() => remove(it.id)}>Remove</button>
              </div>
            </div>
          ))}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <strong>Total: ₹{total.toFixed(2)}</strong>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={clear}>Clear Cart</button>
              {user ? (
                <Link to="/checkout" style={{ padding: '8px 12px', borderRadius: 6, background: '#111', color: '#fff', textDecoration: 'none' }}>
                  Proceed to Checkout
                </Link>
              ) : (
                <Link to="/login" style={{ padding: '8px 12px', borderRadius: 6, background: '#555', color: '#fff', textDecoration: 'none' }}>
                  Login to Checkout
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default Cart
