import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../context/SiteContext'
import api from '../api'
import Loader from '../components/Loader'

export default function Reserve() {
  const { site } = useSite()
  const todayStr = new Date().toISOString().split('T')[0]

  const [date, setDate] = useState(todayStr)
  const [party, setParty] = useState(2)
  const [availability, setAvailability] = useState(null)
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [selectedTime, setSelectedTime] = useState(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  // Kenyan phone validation regex: e.g. +254 712 345 678, 0712345678, 254712345678, +254712345678
  const validateKenyanPhone = (phoneNumber) => {
    const cleaned = phoneNumber.replace(/\s+/g, '').replace(/-/g, '')
    const regex = /^(?:\+254|254|0)?(7\d{8}|1\d{8})$/
    return regex.test(cleaned)
  }

  const handleFetchAvailability = (e) => {
    e.preventDefault()
    // Prevent past dates check
    if (date < todayStr) {
      setServerError('Reservations cannot be made for dates in the past.')
      return
    }
    setLoadingSlots(true)
    setServerError('')
    setSelectedTime(null)
    api.get(`/availability/?date=${date}&party=${party}`)
      .then(res => {
        setAvailability(res.data)
        setLoadingSlots(false)
      })
      .catch(err => {
        setServerError(err.response?.data?.error || 'Failed to check availability')
        setLoadingSlots(false)
      })
  }

  const handleConfirmBooking = (e) => {
    e.preventDefault()

    if (date < todayStr) {
      setServerError('Reservations cannot be made for dates in the past.')
      return
    }

    if (!validateKenyanPhone(phone)) {
      setPhoneError('Please enter a valid Kenyan phone number (e.g. +254 712 345 678 or 0712345678).')
      return
    } else {
      setPhoneError('')
    }

    if (submitting) return // Prevent accidental duplicate submissions
    setSubmitting(true)
    setServerError('')

    api.post('/reservations/', {
      name,
      email,
      phone,
      date,
      time: selectedTime,
      party: Number(party),
      notes
    })
      .then(res => {
        setConfirmedBooking(res.data)
        setSubmitting(false)
      })
      .catch(err => {
        setServerError(err.response?.data?.error || 'Failed to create reservation')
        setSubmitting(false)
      })
  }

  if (confirmedBooking) {
    return (
      <div className="section fade" style={{ padding: '6rem 0' }}>
        <div className="container" style={{ maxWidth: '650px' }}>
          <div className="card" style={{ textAlign: 'center', padding: '3.5rem', background: 'var(--card-bg)', border: '1px solid var(--gold)' }}>
            <span className="section-subtitle">Reservation Confirmed</span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--text)', marginBottom: '1rem', fontSize: '2.4rem' }}>Your Table Awaits</h2>
            <p className="muted" style={{ marginBottom: '2rem' }}>We have saved your booking in our restaurant management system and sent a confirmation email to <strong>{confirmedBooking.email}</strong>.</p>
            
            <div style={{ padding: '1.5rem', background: 'rgba(212,175,55,0.08)', borderRadius: '8px', border: '1px dashed var(--gold)', marginBottom: '2rem' }}>
              <span className="muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', display: 'block', marginBottom: '0.5rem' }}>Reservation Code</span>
              <div style={{ fontSize: '2.8rem', fontWeight: '700', letterSpacing: '6px', color: 'var(--gold)', fontFamily: 'Playfair Display, serif' }}>
                {confirmedBooking.code}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
              <div>
                <span className="muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block' }}>Date</span>
                <strong style={{ color: 'var(--text)', fontSize: '1.1rem' }}>{confirmedBooking.date}</strong>
              </div>
              <div>
                <span className="muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block' }}>Time</span>
                <strong style={{ color: 'var(--text)', fontSize: '1.1rem' }}>{confirmedBooking.time}</strong>
              </div>
              <div>
                <span className="muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block' }}>Party</span>
                <strong style={{ color: 'var(--text)', fontSize: '1.1rem' }}>{confirmedBooking.party} Guests</strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to={`/booking`} className="btn btn-primary">View or Manage Booking</Link>
              <Link to="/" className="btn btn-ghost">Return Home</Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const maxPartyNum = site ? site.max_party : 10
  const partyOptions = []
  for (let i = 1; i <= maxPartyNum; i++) {
    partyOptions.push(i)
  }

  return (
    <div>
      <section className="hero fade" style={{ minHeight: '55vh', backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop)' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">Table Reservation</span>
          <h1 className="hero-title">Reserve Your Experience</h1>
          <p className="hero-subtitle">Join us in Karen, Nairobi around the live-fire hearth for an unforgettable culinary journey.</p>
        </div>
      </section>

      <section className="section fade">
        <div className="container" style={{ maxWidth: '750px' }}>
          {serverError && (
            <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '6px', color: '#f87171', textAlign: 'center', marginBottom: '2rem' }}>
              {serverError}
            </div>
          )}

          <form onSubmit={handleFetchAvailability} className="card" style={{ padding: '1.5rem', marginBottom: '2rem', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
            <span className="section-subtitle">Step 01</span>
            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.2rem, 4vw, 1.6rem)', marginBottom: '1.5rem', color: 'var(--text)' }}>Select Date & Party Size</h3>
            
            <div className="responsive-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '1.5rem' }}>
              <div>
                <label className="muted" style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Date</label>
                <input
                  type="date"
                  className="field"
                  min={todayStr}
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="muted" style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Party Size</label>
                <select
                  className="field"
                  value={party}
                  onChange={e => setParty(e.target.value)}
                >
                  {partyOptions.map(p => (
                    <option key={p} value={p}>{p} {p === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {loadingSlots ? 'Checking Availability...' : 'Check Available Times'}
            </button>
          </form>

          {availability && (
            <div className="card fade" style={{ padding: '2.5rem', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
              <span className="section-subtitle">Step 02</span>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', marginBottom: '1.5rem', color: 'var(--text)' }}>Available Seating Times</h3>
              
              {availability.slots.length === 0 ? (
                <p className="muted" style={{ textAlign: 'center', padding: '2rem 0' }}>No available times for this date and party size. Please select another date.</p>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
                  {availability.slots.map(slot => {
                    const isSelected = selectedTime === slot.time
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setSelectedTime(slot.time)}
                        style={{
                          padding: '0.9rem',
                          borderRadius: '6px',
                          border: '1px solid ' + (isSelected ? 'var(--gold)' : 'var(--border)'),
                          background: isSelected ? 'var(--gold)' : (slot.available ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.01)'),
                          color: isSelected ? '#0b0b0b' : (slot.available ? 'var(--text)' : 'var(--muted)'),
                          cursor: slot.available ? 'pointer' : 'not-allowed',
                          opacity: slot.available ? 1 : 0.4,
                          fontWeight: '600',
                          fontSize: '1rem',
                          transition: 'all 0.2s'
                        }}
                      >
                        {slot.time}
                      </button>
                    )
                  })}
                </div>
              )}

              {selectedTime && (
                <form onSubmit={handleConfirmBooking} className="form fade" style={{ borderTop: '1px solid var(--border)', paddingTop: '2.5rem' }}>
                  <span className="section-subtitle">Step 03</span>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', marginBottom: '1.5rem', color: 'var(--text)' }}>Guest Details</h3>
                  
                  {phoneError && (
                    <div style={{ padding: '0.8rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '6px', color: '#f87171', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                      {phoneError}
                    </div>
                  )}

                  <div className="responsive-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '1.2rem' }}>
                    <div>
                      <label className="muted" style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Full Name</label>
                      <input
                        type="text"
                        className="field"
                        required
                        placeholder="e.g. David Mutua"
                        value={name}
                        onChange={e => setName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="muted" style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
                      <input
                        type="email"
                        className="field"
                        required
                        placeholder="david@example.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="responsive-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '1.5rem' }}>
                    <div>
                      <label className="muted" style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Kenyan Phone Number</label>
                      <input
                        type="text"
                        className="field"
                        required
                        placeholder="+254 7XX XXX XXX"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="muted" style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Dietary / Special Requests</label>
                      <input
                        type="text"
                        className="field"
                        placeholder="Allergies, anniversary, seating preferences"
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '1rem' }}
                    disabled={submitting}
                  >
                    {submitting ? 'Confirming Reservation...' : `Confirm Reservation for ${party} Guests at ${selectedTime}`}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}