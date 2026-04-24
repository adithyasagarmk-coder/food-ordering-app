import React, { useEffect, useState } from 'react'
import { useCart } from '../state/CartContext.jsx'
import { Link } from 'react-router-dom'

function Home() {
  const { add } = useCart()
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [hotels, setHotels] = useState([])
  const [selectedHotelId, setSelectedHotelId] = useState(null)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const [foodsRes, hotelsRes] = await Promise.all([
          fetch('http://localhost:8000/api/foods/'),
          fetch('http://localhost:8000/api/hotels/'),
        ])
        if (!foodsRes.ok || !hotelsRes.ok) throw new Error('Failed to load data')
        const [foodsData, hotelsData] = await Promise.all([foodsRes.json(), hotelsRes.json()])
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

  const filteredFoods = selectedHotelId
    ? foods.filter(f => f.hotels?.some(h => h.id === selectedHotelId))
    : foods

  return (
    <main style={{ maxWidth: 600, margin: '0 auto', padding: '0 20px 40px' }}>
      {/* Location Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '10px 0 24px' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ background: 'white', padding: 8, borderRadius: 12, boxShadow: 'var(--shadow-sm)' }}>
             <span style={{ fontSize: 18 }}>📍</span>
          </div>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Location</div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Mandya, Karnataka ▾</div>
          </div>
        </div>
      </div>

      {/* Promo Banner */}
      <section style={{ 
        background: 'linear-gradient(135deg, #FFF9F3 0%, #FFE8D6 100%)', 
        borderRadius: 24, 
        padding: 24, 
        display: 'flex', 
        alignItems: 'center', 
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ flex: 1, zIndex: 1 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>The Fastest In<br/>Delivery <span style={{ color: 'var(--primary)' }}>Food</span></h3>
          <button style={{ 
            marginTop: 12, border: 'none', background: 'var(--primary)', 
            color: 'white', padding: '6px 12px', borderRadius: 20, 
            fontSize: 12, fontWeight: 600 
          }}>Order Now</button>
        </div>
        <img src="/images/pizza_promo.png" alt="Promo" style={{ width: 140, position: 'absolute', right: -10, top: 0, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))' }} />
      </section>

      {/* Hostels */}
      <section style={{ marginBottom: 24 }}>
        <h4 style={{ margin: '0 0 16px', fontSize: 18, fontWeight: 600 }}>Hostels</h4>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 10, scrollbarWidth: 'none' }}>
           <button 
             className={`category-pill ${selectedHotelId === null ? 'active' : ''}`}
             onClick={() => setSelectedHotelId(null)}
           >
             All
           </button>
           {hotels.map(hotel => (
             <button 
               key={hotel.id} 
               className={`category-pill ${selectedHotelId === hotel.id ? 'active' : ''}`}
               onClick={() => setSelectedHotelId(hotel.id)}
             >
               {hotel.name}
             </button>
           ))}
        </div>
      </section>

      {/* Popular Now */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
           <h4 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Popular Now</h4>
           <span 
             onClick={() => setShowAll(!showAll)} 
             style={{ fontSize: 14, color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}
           >
             {showAll ? 'View Less ➔' : 'View All ➔'}
           </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {filteredFoods.slice(0, showAll ? filteredFoods.length : 4).map(item => (
            <Link 
              to={`/food/${item.id}`} 
              key={item.id} 
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="card" style={{ padding: 12, textAlign: 'center', position: 'relative' }}>
                <img 
                  src={item.image_src || item.image_url || '/images/floating_burger.png'} 
                  alt={item.name} 
                  style={{ width: '100%', height: 110, objectFit: 'contain', marginBottom: 8 }} 
                />
                <h5 style={{ margin: '8px 0 4px', fontSize: 14, fontWeight: 600 }}>{item.name}</h5>
                <p style={{ margin: '0 0 8px', fontSize: 11, color: 'var(--text-muted)' }}>
                  {item.hotels && item.hotels.length > 0 ? item.hotels[0].name : '\u00A0'}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 4 }}>
                  <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>₹</span>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>{Number(item.price).toFixed(0)}</span>
                </div>
                <div style={{ position: 'absolute', top: 8, right: 8, fontSize: 12 }}>🔥</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home
