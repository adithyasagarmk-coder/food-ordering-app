import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../state/CartContext.jsx'

function FoodDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { add } = useCart()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [qty, setQty] = useState(1)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/foods/${id}/`)
        if (!res.ok) throw new Error('Not found')
        const data = await res.json()
        setItem(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading) return <main style={{ padding: 32, textAlign: 'center' }}>Loading...</main>
  if (error) return <main style={{ padding: 32, textAlign: 'center' }}>Error: {error}</main>
  if (!item) return <main style={{ padding: 32, textAlign: 'center' }}>Not found</main>

  return (
    <main style={{ maxWidth: 600, margin: '0 auto', padding: '0 0 100px', position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 20px', alignItems: 'center' }}>
        <button 
          onClick={() => navigate(-1)} 
          style={{ 
            background: 'white', border: 'none', padding: 10, borderRadius: 12, 
            boxShadow: 'var(--shadow-sm)', cursor: 'pointer', fontSize: 18 
          }}
        >
          ←
        </button>
        <button 
          style={{ 
            background: 'white', border: 'none', padding: 10, borderRadius: 12, 
            boxShadow: 'var(--shadow-sm)', cursor: 'pointer', fontSize: 18 
          }}
        >
          ⋯
        </button>
      </div>

      {/* Floating Image */}
      <div style={{ padding: '0 20px', textAlign: 'center', marginTop: 20 }}>
        <img
          src={item.image_src || item.image_url || '/images/floating_burger.png'}
          alt={item.name}
          className="animate-float"
          style={{ 
            width: '100%', maxWidth: 300, height: 'auto', 
            objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))' 
          }}
        />
      </div>

      {/* Info Card */}
      <section style={{ 
        background: 'white', borderTopLeftRadius: 40, borderTopRightRadius: 40, 
        padding: '32px 24px', marginTop: 40, boxShadow: '0 -20px 40px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>{item.name}</h1>
            <div style={{ color: 'var(--amber)', fontSize: 12, fontWeight: 600, marginTop: 4 }}>
               📍 {item.hotels && item.hotels.length > 0 ? item.hotels.map(h => h.name).join(', ') : 'Unknown Hotel'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14 }}>$</span>
            <span style={{ fontSize: 24, fontWeight: 700 }}>{Number(item.price).toFixed(2)}</span>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: 'var(--amber)' }}>⭐</span>
            <span style={{ fontWeight: 600, fontSize: 14 }}>4.8</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: '#FF4B4B' }}>🔥</span>
            <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-muted)' }}>150 Kcal</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: '#FFC700' }}>⏰</span>
            <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-muted)' }}>5-10 Min</span>
          </div>
        </div>

        <p style={{ 
          color: 'var(--text-muted)', 
          fontSize: 14, 
          lineHeight: 1.6, 
          marginBottom: 8,
          display: isExpanded ? 'block' : '-webkit-box',
          WebkitLineClamp: isExpanded ? 'unset' : 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {item.description || `This ${item.name} uses 100% quality ingredients with fresh vegetables and our secret sauce.`} 
        </p>
        <div style={{ marginBottom: 24 }}>
          <span 
            onClick={() => setIsExpanded(!isExpanded)}
            style={{ color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}
          >
            {isExpanded ? 'Read Less' : 'Read More'}
          </span>
        </div>

        {/* Available Hotels */}
        {item.hotels && item.hotels.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Available at Hotels</h3>
            <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8, scrollbarWidth: 'none' }}>
              {item.hotels.map(hotel => (
                  <div key={hotel.id} style={{ 
                    border: '1px solid #eee', borderRadius: 16, padding: '12px', 
                    display: 'flex', alignItems: 'center', gap: 12, minWidth: 220, flexShrink: 0,
                    boxShadow: 'var(--shadow-sm)', background: '#fafafc'
                  }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, paddingBottom: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>🏨</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: '#111' }}>{hotel.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{hotel.address || 'Location'}</div>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        )}

        {/* Quantity Toggle */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
          <div style={{ 
            display: 'flex', alignItems: 'center', background: 'var(--primary)', 
            borderRadius: 20, padding: '4px 12px', color: 'white' 
          }}>
            <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: 'none', border: 'none', color: 'white', fontSize: 20, padding: '0 10px', cursor: 'pointer' }}>-</button>
            <span style={{ width: 30, textAlign: 'center', fontWeight: 600 }}>{qty}</span>
            <button onClick={() => setQty(qty + 1)} style={{ background: 'none', border: 'none', color: 'white', fontSize: 20, padding: '0 10px', cursor: 'pointer' }}>+</button>
          </div>
        </div>
      </section>

      {/* Floating Add to Cart Button */}
      <div style={{ 
        position: 'fixed', bottom: 20, left: 0, right: 0, 
        padding: '0 24px', maxWidth: 600, margin: '0 auto' 
      }}>
        <button 
          onClick={() => add(item, qty)}
          className="btn-primary" 
          style={{ width: '100%', borderRadius: 20, height: 60, fontSize: 18 }}
        >
          Add to Cart
        </button>
      </div>
    </main>
  )
}

export default FoodDetail
