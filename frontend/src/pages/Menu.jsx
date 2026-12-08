import React, { useState, useEffect } from 'react'
import api from '../api'
import DishCard from '../components/DishCard'
import Loader from '../components/Loader'

export default function Menu() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTags, setActiveTags] = useState([])

  useEffect(() => {
    api.get('/menu/')
      .then(res => {
        setCategories(res.data.categories)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const toggleTag = (tag) => {
    if (activeTags.includes(tag)) {
      setActiveTags(activeTags.filter(t => t !== tag))
    } else {
      setActiveTags([...activeTags, tag])
    }
  }

  if (loading) return <Loader />

  let allItems = []
  categories.forEach(c => {
    c.items.forEach(i => {
      allItems.push({ ...i, categoryName: c.name })
    })
  })

  const filteredItems = allItems.filter(item => {
    if (activeTab !== 'all' && item.categoryName !== activeTab) {
      return false
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase()
      const matchName = item.name.toLowerCase().includes(q)
      const matchDesc = item.description.toLowerCase().includes(q)
      if (!matchName && !matchDesc) return false
    }
    for (let i = 0; i < activeTags.length; i++) {
      if (!item.tags.includes(activeTags[i])) {
        return false
      }
    }
    return true
  })

  const availableTags = ["V", "VG", "GF", "Spicy"]

  return (
    <div>
      <section className="hero fade" style={{ minHeight: '60vh', backgroundImage: 'url(https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop)' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">Gastronomic Excellence</span>
          <h1 className="hero-title">The Menu</h1>
          <p className="hero-subtitle">Wood-fired delicacies, dry-aged steaks, and artisanal Kenyan flavors.</p>
        </div>
      </section>

      <section className="section fade">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', marginBottom: '3.5rem' }}>
            <input
              type="text"
              className="field"
              placeholder="Search delicacies and ingredients..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ maxWidth: '500px', textAlign: 'center', fontSize: '1.05rem', borderRadius: '50px' }}
            />

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => setActiveTab('all')}
                className={`btn ${activeTab === 'all' ? 'btn-primary' : 'btn-ghost'}`}
                style={{ padding: '0.6rem 1.8rem', fontSize: '0.85rem' }}
              >
                All Dishes
              </button>
              {categories.map(c => (
                <button
                  key={c.name}
                  onClick={() => setActiveTab(c.name)}
                  className={`btn ${activeTab === c.name ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ padding: '0.6rem 1.8rem', fontSize: '0.85rem' }}
                >
                  {c.name}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              {availableTags.map(tag => {
                const isActive = activeTags.includes(tag)
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    style={{
                      background: isActive ? 'var(--gold)' : 'rgba(255,255,255,0.03)',
                      color: isActive ? '#0b0b0b' : 'var(--muted)',
                      cursor: 'pointer',
                      border: '1px solid ' + (isActive ? 'var(--gold)' : 'var(--border)'),
                      padding: '0.4rem 1rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      transition: 'all 0.2s'
                    }}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0' }}>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--gold)' }}>No culinary matches found</h3>
              <p className="muted">Try adjusting your search terms or dietary filters.</p>
            </div>
          ) : (
            <div className="grid">
              {filteredItems.map(item => (
                <DishCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}