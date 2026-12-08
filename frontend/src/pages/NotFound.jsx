import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="section fade" style={{ textAlign: 'center', padding: '5rem 0' }}>
      <div className="container" style={{ maxWidth: '500px' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '3rem', marginBottom: '1rem', color: 'var(--accent)' }}>404</h1>
        <p className="muted" style={{ marginBottom: '2rem' }}>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    </div>
  )
}
