import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

function HotelDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [hotel, setHotel] = useState(null)
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const [hotelsRes, foodsRes] = await Promise.all([
          fetch('http://127.0.0.1:8000/api/hotels/'),
          fetch('http://127.0.0.1:8000/api/foods/')
        ])
        if (!hotelsRes.ok || !foodsRes.ok) throw new Error('Failed to load')
        const [hotelsData, foodsData] = await Promise.all([hotelsRes.json(), foodsRes.json()])
        
        const currentHotel = hotelsData.find(h => h.id === Number(id))
        if (!currentHotel) throw new Error('Hotel not found')
        setHotel(currentHotel)
        
        // Match foods that have this hotel in their hotels list
        setFoods(foodsData.filter(f => f.hotels?.some(h => h.id === currentHotel.id)))
        
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading) return <main style={{ padding: 32, textAlign: 'center' }}>Loading...</main>
  if (error) return <main style={{ padding: 32, textAlign: 'center', color: 'red' }}>Error: {error}</main>
  if (!hotel) return <main style={{ padding: 32, textAlign: 'center' }}>Hotel not found</main>

  return (
    <main style={{ maxWidth: 600, margin: '0 auto', padding: '0 0 80px', position: 'relative' }}>
      {/* Header Back Button */}
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
        <button 
          onClick={() => navigate(-1)} 
          style={{ 
            background: 'white', border: 'none', padding: 10, borderRadius: 12, 
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)', cursor: 'pointer', fontSize: 18 
          }}
        >
          ←
        </button>
      </div>

      {/* Hero Header Area */}
      <div style={{ width: '100%', height: 200, background: 'linear-gradient(135deg, #FF9966, #FF5E62)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'url("/burger.png")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'blur(3px)' }} />
      </div>

      {/* Hotel Information Box */}
      <div style={{ 
        background: 'white', 
        borderTopLeftRadius: 32, 
        borderTopRightRadius: 32, 
        marginTop: -32, 
        padding: '32px 24px', 
        position: 'relative', 
        boxShadow: '0 -10px 30px rgba(0,0,0,0.05)',
        minHeight: '400px'
      }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>{hotel.name}</h1>
        <p style={{ margin: '8px 0 32px', color: 'var(--text-muted)' }}>📍 Location: {hotel.address}</p>

        <h3 style={{ margin: '0 0 20px', fontSize: 20, fontWeight: 700 }}>Menu Highlights</h3>
        
        {foods.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No signature menu items are listed at this location yet.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {foods.map(item => (
              <Link to={`/food/${item.id}`} key={item.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card" style={{ padding: 12, textAlign: 'center', position: 'relative', height: '100%' }}>
                  <img 
                    src={item.image_src || item.image_url || '/images/floating_burger.png'} 
                    alt={item.name} 
                    style={{ width: '100%', height: 110, objectFit: 'contain', marginBottom: 8 }} 
                  />
                  <h5 style={{ margin: '8px 0 4px', fontSize: 14, fontWeight: 600 }}>{item.name}</h5>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>₹</span>
                    <span style={{ fontSize: 16, fontWeight: 700 }}>{Number(item.price).toFixed(0)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default HotelDetail
