import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

function AddProduct() {
  const { token, user } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image_url: '',
    hotel_name: ''
  })
  const [options, setOptions] = useState([{ name: '', price_adjustment: '0.00' }])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!user || !user.is_staff) {
    return (
      <main style={{ padding: 32, fontFamily: 'system-ui, Arial', maxWidth: 420, margin: '24px auto' }}>
        <p style={{ color: 'red' }}>Access Denied. You must be an administrator to add products.</p>
        <button onClick={() => navigate('/home')} style={{ padding: '8px 12px' }}>Go Back</button>
      </main>
    )
  }

  function handleChange(e) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  function handleOptionChange(index, e) {
    const { name, value } = e.target
    const updated = [...options]
    updated[index] = { ...updated[index], [name]: value }
    setOptions(updated)
  }

  function addOption() {
    setOptions([...options, { name: '', price_adjustment: '0.00' }])
  }

  function removeOption(index) {
    setOptions(options.filter((_, i) => i !== index))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    // Filter out options that have no name
    const validOptions = options.filter(opt => opt.name.trim() !== '')
    
    try {
      const res = await fetch('http://localhost:8000/api/foods/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          options: validOptions
        })
      })

      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Failed to add product: ${res.statusText} (${text})`)
      }

      navigate('/home')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ padding: 32, fontFamily: 'system-ui, Arial', maxWidth: 500, margin: '24px auto' }}>
      <h1>Add Product</h1>
      {error && <div style={{ color: 'red', marginBottom: 16, background: '#fee', padding: 8, borderRadius: 4 }}>{error}</div>}
      
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3>Basic Details</h3>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <strong>Name *</strong>
            <input name="name" value={formData.name} onChange={handleChange} required style={{ padding: 8 }} placeholder="E.g. Masala Dosa" />
          </label>
          
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <strong>Description</strong>
            <textarea name="description" value={formData.description} onChange={handleChange} style={{ padding: 8, minHeight: 80 }} placeholder="Food description..." />
          </label>
          
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <strong>Price *</strong>
            <input name="price" type="number" step="0.01" min="0" value={formData.price} onChange={handleChange} required style={{ padding: 8 }} placeholder="Ex: 50.00" />
          </label>
          
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <strong>Image URL</strong>
            <input name="image_url" type="url" value={formData.image_url} onChange={handleChange} style={{ padding: 8 }} placeholder="https://example.com/image.jpg" />
          </label>
          
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <strong>Hotel Name</strong>
            <input name="hotel_name" value={formData.hotel_name} onChange={handleChange} style={{ padding: 8 }} placeholder="Provide a hotel or restaurant name" />
          </label>
        </section>

        <section style={{ borderTop: '1px solid #ddd', paddingTop: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Product Options</h3>
            <button type="button" onClick={addOption} style={{ padding: '4px 8px', fontSize: '0.8rem' }}>+ Add Option</button>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 12 }}>Options like 'Regular/Large' or 'Extra Cheese'</p>
          
          {options.map((opt, index) => (
            <div key={index} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
              <input 
                placeholder="Option name" 
                name="name" 
                value={opt.name} 
                onChange={(e) => handleOptionChange(index, e)} 
                style={{ flex: 1, padding: 8 }} 
              />
              <input 
                placeholder="Price Adj" 
                name="price_adjustment" 
                type="number" 
                step="0.01" 
                value={opt.price_adjustment} 
                onChange={(e) => handleOptionChange(index, e)} 
                style={{ width: 100, padding: 8 }} 
              />
              <button type="button" onClick={() => removeOption(index)} style={{ padding: '8px 12px', background: '#eee', border: 'none', borderRadius: 4, cursor: 'pointer' }}>&times;</button>
            </div>
          ))}
        </section>
        
        <button type="submit" disabled={loading} style={{ padding: '12px', marginTop: 12, backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: 4, cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold' }}>
          {loading ? 'Adding...' : 'Add Product with Options'}
        </button>
      </form>
    </main>
  )
}

export default AddProduct
