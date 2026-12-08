import React, { useState } from 'react'
import api from '../api'
import Loader from '../components/Loader'

export default function Manage() {
  const [code, setCode] = useState('')
  const [email, setEmail] = useState('')
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [confirmingCancel, setConfirmingCancel] = useState(false)
  const [cancelling, setCancelling] = useState(false)

  const handleLookup = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setBooking(null)
    setConfirmingCancel(false)

    api.get(`/reservations/${code.trim()}/?email=${encodeURIComponent(email.trim())}`)
      .then(res => {
        setBooking(res.data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.response?.data?.error || 'Booking not found')
        setLoading(false)
      })
  }

  const handleCancel = () => {
    setCancelling(true)
    setError('')
    api.post(`/reservations/${booking.code}/cancel/`, { email: booking.email })
      .then(res => {
        setBooking(res.data)
        setCancelling(false)
        setConfirmingCancel(false)
      })
      .catch(err => {
        setError(err.response?.data?.error || 'Failed to cancel booking')
        setCancelling(false)
      })
  }

  return (
    <div className="section fade">
      <div className="container" style={{ maxWidth: '600px' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', textAlign: 'center', marginBottom: '1.5rem', color: 'var(--accent)' }}>Manage Booking</h1>

        <form onSubmit={handleLookup} className="form card" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label className="muted" style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem' }}>Booking Code (6 characters)</label>
              <input
                type="text"
                className="field"
                maxLength="6"
                style={{ textTransform: 'uppercase' }}
                value={code}
                onChange={e => setCode(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="muted" style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem' }}>Email Address</label>
              <input
                type="email"
                className="field"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Find Booking</button>
          </div>
        </form>

        {error && <p className="error" style={{ textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}
        {loading && <Loader />}

        {booking && !loading && (
          <div className="card fade">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontFamily: 'Georgia, serif', color: 'var(--accent)' }}>Booking #{booking.code}</h3>
              <span className={`chip`} style={{ background: booking.status === 'confirmed' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(200, 85, 61, 0.2)', color: booking.status === 'confirmed' ? '#81c784' : '#e57373' }}>
                {booking.status.toUpperCase()}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <p><strong>Name:</strong> {booking.name}</p>
              <p><strong>Date:</strong> {booking.date}</p>
              <p><strong>Time:</strong> {booking.time}</p>
              <p><strong>Party Size:</strong> {booking.party} guests</p>
              {booking.notes && <p><strong>Notes:</strong> {booking.notes}</p>}
            </div>

            {booking.status === 'confirmed' && !confirmingCancel && (
              <button
                type="button"
                className="btn btn-danger"
                style={{ width: '100%' }}
                onClick={() => setConfirmingCancel(true)}
              >
                Cancel this booking
              </button>
            )}

            {confirmingCancel && (
              <div style={{ background: 'rgba(200, 85, 61, 0.1)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ember)' }}>
                <p style={{ marginBottom: '1rem', textAlign: 'center' }}>Are you sure you want to cancel this booking?</p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ flex: 1 }}
                    onClick={() => setConfirmingCancel(false)}
                  >
                    Keep Booking
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    style={{ flex: 1 }}
                    disabled={cancelling}
                    onClick={handleCancel}
                  >
                    {cancelling ? 'Cancelling...' : 'Yes, Cancel'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
