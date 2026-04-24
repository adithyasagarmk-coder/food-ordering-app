
import React, { useEffect, useState } from 'react'

function Hotels() {
  const [foods, setFoods] = useState([])
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [name, setName] = useState('')
  const [address, setAddress] = useState('Mandya')
  const [selectedFoods, setSelectedFoods] = useState([])
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const [foodsRes, hotelsRes] = await Promise.all([
          fetch('http://127.0.0.1:8000/api/foods/'),
          fetch('http://127.0.0.1:8000/api/hotels/'),
        ])
        if (!foodsRes.ok) throw new Error('Failed to load foods')
        if (!hotelsRes.ok) throw new Error('Failed to load hotels')
        const foodsData = await foodsRes.json()
        const hotelsData = await hotelsRes.json()
        setFoods(foodsData)
        setHotels(hotelsData)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('http://127.0.0.1:8000/api/hotels/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, address, foods: selectedFoods })
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Create failed (${res.status}): ${text}`)
      }
      const created = await res.json()
      setHotels(prev => [created, ...prev])
      setName('')
      setAddress('Mandya')
      setSelectedFoods([])
    } catch (e) {
      setError(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  function toggleFood(id) {
    setSelectedFoods(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  return (
    <main style={{ fontFamily: 'system-ui, Arial', maxWidth: 900, margin: '24px auto', padding: '0 16px' }}>
      <h1>Hotels</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      <section style={{ margin: '16px 0', padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
        <h3 style={{ marginTop: 0 }}>Add Hotel</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Name</span>
            <input value={name} onChange={e => setName(e.target.value)} required style={{ padding: 8 }} />
          </label>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Address</span>
            <input value={address} onChange={e => setAddress(e.target.value)} required style={{ padding: 8 }} />
          </label>
          <div>
            <div style={{ marginBottom: 6 }}>Foods</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 8 }}>
              {foods.map(f => (
                <label key={f.id} style={{ display: 'flex', gap: 8, alignItems: 'center', border: '1px solid #eee', padding: 8, borderRadius: 6 }}>
                  <input
                    type="checkbox"
                    checked={selectedFoods.includes(f.id)}
                    onChange={() => toggleFood(f.id)}
                  />
                  <span>{f.name}</span>
                </label>
              ))}
            </div>
          </div>
          <button disabled={submitting} type="submit" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #111', background: '#111', color: '#fff', cursor: 'pointer' }}>
            {submitting ? 'Saving...' : 'Save Hotel'}
          </button>
        </form>
        <p style={{ color: '#666', marginTop: 8 }}>
          Note: Creating hotels requires admin access on the API.
        </p>
      </section>

      <section style={{ margin: '24px 0' }}>
        <h3>Existing Hotels</h3>
        <div style={{ display: 'grid', gap: 12 }}>
          {hotels.map(h => (
            <div key={h.id} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>{h.name}</strong>
                <span style={{ color: '#555' }}>{h.address}</span>
              </div>
              <div style={{ marginTop: 8, color: '#333' }}>
                Foods: {Array.isArray(h.foods) && h.foods.length ? h.foods.join(', ') : 'None'}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Hotels
