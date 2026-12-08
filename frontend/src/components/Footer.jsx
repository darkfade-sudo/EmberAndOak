import React from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../context/SiteContext'

export default function Footer() {
  const { site } = useSite()

  return (
    <footer style={{ 
      background: '#070707', 
      borderTop: '1px solid var(--border)', 
      padding: '5rem 0 3rem 0',
      marginTop: '6rem',
      color: 'var(--muted)'
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', color: 'var(--gold)', letterSpacing: '2px', marginBottom: '1rem', fontWeight: 'bold' }}>
              {site?.name || 'EMBER & OAK'}
            </div>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              {site?.tagline || 'Wood-fired cooking, slow evenings, and authentic Kenyan heritage.'}
            </p>
            <div style={{ fontSize: '0.9rem', color: 'var(--gold)' }}>
              📍 {site?.address || 'Nairobi, Kenya'}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--text)', fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', marginBottom: '1.2rem', letterSpacing: '1px' }}>
              Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.95rem' }}>
              <Link to="/" style={{ transition: 'color 0.2s' }}>Home</Link>
              <Link to="/story" style={{ transition: 'color 0.2s' }}>Our Story</Link>
              <Link to="/menu" style={{ transition: 'color 0.2s' }}>Menu</Link>
              <Link to="/gallery" style={{ transition: 'color 0.2s' }}>Gallery</Link>
              <Link to="/contact" style={{ transition: 'color 0.2s' }}>Contact</Link>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--text)', fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', marginBottom: '1.2rem', letterSpacing: '1px' }}>
              Reservations & More
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              <Link to="/reserve" style={{ color: 'var(--gold)' }}>Reserve a Table</Link>
              <Link to="/booking">Manage Booking</Link>
            </div>
            <div style={{ fontSize: '0.9rem' }}>
              📞 {site?.phone || '+254 700 000000'}
            </div>
          </div>
        </div>

        <div style={{ 
          borderTop: '1px solid var(--border)', 
          paddingTop: '2rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem'
        }}>
          <p>&copy; {new Date().getFullYear()} {site?.name || 'Ember & Oak'}. All rights reserved.</p>
          <p style={{ letterSpacing: '1px', textTransform: 'uppercase' }}>Crafted for Luxury Kenyan Dining</p>
        </div>
      </div>
    </footer>
  )
}