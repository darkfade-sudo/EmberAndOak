import React from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../context/SiteContext'

export default function Story() {
  const { site } = useSite()

  return (
    <div>
      <section className="hero fade" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1920&auto=format&fit=crop)' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">Heritage & Craftsmanship</span>
          <h1 className="hero-title">Our Story & Philosophy</h1>
          <p className="hero-subtitle">Where ancient Kenyan culinary traditions meet contemporary fine dining elegance.</p>
        </div>
      </section>

      <section className="section fade">
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'center', gap: '4rem', marginBottom: '6rem' }}>
            <div>
              <span className="section-subtitle">The Origin</span>
              <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Born from Smoke & Soil</h2>
              <p className="muted" style={{ lineHeight: '1.8', marginBottom: '1.2rem' }}>
                Founded in the vibrant heart of Nairobi, {site?.name || 'Ember & Oak'} is born from a deep reverence for open-flame cooking, ancestral Kenyan culinary roots, and modern gastronomic artistry.
              </p>
              <p className="muted" style={{ lineHeight: '1.8' }}>
                Our hearth burns live hardwood daily, imparting rich, smoky, earthy notes into every masterpiece we serve to our cherished guests.
              </p>
            </div>
            <div className="card" style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--border-gold)' }}>
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop" 
                alt="Dining Atmosphere" 
                style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>

          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'center', gap: '4rem' }}>
            <div className="card" style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--border-gold)', order: window.innerWidth <= 900 ? 2 : 1 }}>
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop" 
                alt="Chef Cooking" 
                style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ order: window.innerWidth <= 900 ? 1 : 2 }}>
              <span className="section-subtitle">Ingredients</span>
              <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Pristine Terroir</h2>
              <p className="muted" style={{ lineHeight: '1.8', marginBottom: '1.2rem' }}>
                We work hand-in-hand with local farmers, regenerative growers, and coastal fishermen to source hyper-seasonal, pristine ingredients.
              </p>
              <p className="muted" style={{ lineHeight: '1.8', marginBottom: '2rem' }}>
                Every cut of meat, every heirloom vegetable, and every spice blend tells a distinct story of Kenyan heritage and uncompromising craftsmanship.
              </p>
              <Link to="/reserve" className="btn btn-primary">Book Your Experience</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}