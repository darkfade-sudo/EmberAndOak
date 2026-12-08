import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSite } from '../context/SiteContext'

export default function Navbar() {
  const { site } = useSite()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'between', width: '100%' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', letterSpacing: '2px', color: 'var(--accent)', fontWeight: 'bold' }}>
            {site?.name || 'EMBER & OAK'}
          </span>
          <span style={{ fontSize: '0.65rem', letterSpacing: '3px', color: 'var(--muted)', textTransform: 'uppercase' }}>
            Kenyan Heritage
          </span>
        </Link>

        <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
          <Link to="/story" className={isActive('/story') ? 'active' : ''}>Our Story</Link>
          <Link to="/menu" className={isActive('/menu') ? 'active' : ''}>Menu</Link>
          <Link to="/gallery" className={isActive('/gallery') ? 'active' : ''}>Gallery</Link>
          <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link>
          <Link to="/booking" className={isActive('/booking') ? 'active' : ''}>Manage</Link>
          <Link to="/reserve" className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
            Reserve a Table
          </Link>
        </div>

        <button 
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: 'none', border: 'none', color: 'var(--text)', fontSize: '1.5rem', cursor: 'pointer', display: 'none' }}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}
