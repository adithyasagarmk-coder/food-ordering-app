import React from 'react'
import { Link } from 'react-router-dom'

function Welcome() {
  return (
    <main style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Hero Image Section */}
      <section style={{ 
        flex: 1, 
        width: '100%', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'flex-end',
        paddingTop: 20
      }}>
        <img 
          src="/images/chef_hero.png" 
          alt="Chef" 
          className="animate-float"
          style={{ 
            width: '100%', 
            maxWidth: 450, 
            height: 'auto', 
            objectFit: 'contain',
            marginBottom: -20,
            zIndex: 1
          }} 
        />
      </section>

      {/* Content Section */}
      <section style={{ 
        flex: 1, 
        width: '100%', 
        maxWidth: 500, 
        background: 'var(--white)', 
        borderTopLeftRadius: 40, 
        borderTopRightRadius: 40, 
        padding: '40px 32px',
        textAlign: 'center',
        boxShadow: '0 -10px 40px rgba(0,0,0,0.05)',
        zIndex: 2
      }}>
        <h1 style={{ 
          fontSize: 32, 
          fontWeight: 700, 
          margin: 0, 
          lineHeight: 1.2,
          color: 'var(--text-dark)'
        }}>
          The Fastest In <br />
          Delivery <span style={{ color: 'var(--primary)' }}>Food</span>
        </h1>
        
        <p style={{ 
          color: 'var(--text-muted)', 
          margin: '16px 0 32px', 
          fontSize: 15, 
          lineHeight: 1.6 
        }}>
          Our job is to filling your tummy with <br />
          delicious food and fast delivery.
        </p>

        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 32 }}>
          <div style={{ width: 14, height: 4, borderRadius: 2, background: 'var(--amber)' }}></div>
          <div style={{ width: 6, height: 4, borderRadius: 2, background: '#eee' }}></div>
          <div style={{ width: 6, height: 4, borderRadius: 2, background: '#eee' }}></div>
        </div>

        <Link to="/home" className="btn-primary" style={{ display: 'block', textDecoration: 'none', width: '100%', maxWidth: 240, margin: '0 auto' }}>
          Get Started
        </Link>
      </section>
    </main>
  )
}

export default Welcome
