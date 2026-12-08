import React, { useState } from 'react'

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')

  const images = [
    {
      title: "Premium Nyama Choma",
      category: "Main Course",
      url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Karen Sanctuary Dining Room",
      category: "Interior",
      url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Kenyan Samosas & Kachumbari",
      category: "Starters",
      url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Live Hardwood Hearth",
      category: "Kitchen",
      url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Grilled Whole Tilapia",
      category: "Seafood",
      url: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "The Legendary Dawa Cocktail",
      category: "Bar",
      url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
    }
  ]

  const filters = ['All', 'Main Course', 'Interior', 'Starters', 'Kitchen', 'Seafood', 'Bar']
  const filteredImages = activeFilter === 'All' ? images : images.filter(img => img.category === activeFilter)

  return (
    <div>
      <section className="hero fade" style={{ minHeight: '45vh', backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop)' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">Visual Sanctuary</span>
          <h1 className="hero-title">Atmosphere & Craft</h1>
          <p className="hero-subtitle">A glimpse into our world of flame, warmth, and exquisite Kenyan hospitality.</p>
        </div>
      </section>

      <section className="section fade" style={{ padding: '3rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`btn ${activeFilter === filter ? 'btn-primary' : 'btn-ghost'}`}
                style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', minHeight: '40px', touchAction: 'manipulation' }}
              >
                {filter}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }} className="gallery-grid">
            {filteredImages.map((img, index) => (
              <div 
                key={index} 
                className="card" 
                style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--border)' }}
              >
                <div style={{ height: '280px', overflow: 'hidden', position: 'relative' }}>
                  <img 
                    src={img.url} 
                    alt={img.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>
                <div style={{ padding: '1.5rem', background: 'var(--card-bg)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: '650' }}>
                    {img.category}
                  </span>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', marginTop: '0.4rem', color: 'var(--text)' }}>
                    {img.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}