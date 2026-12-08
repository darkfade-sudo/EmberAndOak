import React from 'react'

export default function DishCard({ item }) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ 
          width: '55px', 
          height: '55px', 
          borderRadius: '12px', 
          background: 'rgba(212, 175, 55, 0.08)', 
          border: '1px solid rgba(212, 175, 55, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.8rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
        }}>
          {item.emoji || '🔥'}
        </div>
        <span style={{ 
          fontSize: '1.25rem', 
          fontWeight: '700', 
          fontFamily: 'Playfair Display, serif',
          color: 'var(--gold)' 
        }}>
          KSh {Number(item.price).toLocaleString()}
        </span>
      </div>
      <div>
        <h3 style={{ fontSize: '1.25rem', fontFamily: 'Playfair Display, serif', marginBottom: '0.4rem', color: 'var(--text)' }}>
          {item.name}
        </h3>
        <p className="muted" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
          {item.description}
        </p>
      </div>
      {item.tags && item.tags.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
          {item.tags.map(t => (
            <span key={t} style={{
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              padding: '0.3rem 0.8rem',
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.03)',
              color: 'var(--muted)',
              border: '1px solid var(--border)'
            }}>{t}</span>
          ))}
        </div>
      )}
    </div>
  )
}