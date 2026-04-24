import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../state/CartContext.jsx'

function Checkout() {
  const navigate = useNavigate()
  const { state, total, clear } = useCart()
  const items = Object.values(state.items)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [processing, setProcessing] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (!name.trim()) return setError('Name is required')
    if (!/^\+?[0-9\-\s]{7,15}$/.test(phone)) return setError('Enter a valid phone number')
    if (items.length === 0) return setError('Your cart is empty')
    setProcessing(true)
    try {
      const payload = {
        name,
        phone,
        items: items.map(it => ({
          food: it.id,
          quantity: it.quantity,
          unit_price: Number(it.price)
        }))
      }
      const res = await fetch('http://localhost:8000/api/orders/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Order failed (${res.status}): ${text}`)
      }
      const data = await res.json()
      clear()
      navigate('/')
      alert(`Order placed! Order #${data.id}, items: ${data.items_count}, total: ₹${Number(data.total_amount).toFixed(2)}`)
    } catch (e) {
      setError('Payment failed, try again')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <main style={{ padding: 32, fontFamily: 'system-ui, Arial', maxWidth: 900, margin: '0 auto' }}>
      <h1>Checkout</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <section>
          <h3>Contact Details</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label>
              Name
              <input value={name} onChange={e => setName(e.target.value)} required style={{ width: '100%', padding: 8 }} />
            </label>
            <label>
              Phone
              <input value={phone} onChange={e => setPhone(e.target.value)} required placeholder="e.g. +91 98765 43210" style={{ width: '100%', padding: 8 }} />
            </label>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Link to="/cart" style={{ textDecoration: 'none' }}>Back to Cart</Link>
              <button type="submit" disabled={processing} style={{ padding: '10px 14px' }}>
                {processing ? 'Processing…' : 'Confirm & Pay'}
              </button>
            </div>
          </form>
        </section>
        <section>
          <h3>Order Summary</h3>
          {items.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {items.map(it => (
                <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '6px 0' }}>
                  <span>{it.name} × {it.quantity}</span>
                  <span>₹{(Number(it.price) * it.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <strong>Total</strong>
                <strong>₹{total.toFixed(2)}</strong>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Checkout
