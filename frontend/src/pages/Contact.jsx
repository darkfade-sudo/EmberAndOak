import React, { useState } from 'react'
import { useSite } from '../context/SiteContext'

export default function Contact() {
  const { site } = useSite()
  const [sent, setSent] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div>
      <section className="hero fade" style={{ minHeight: '60vh', backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop)' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">Connect With Us</span>
          <h1 className="hero-title">Contact & Location</h1>
          <p className="hero-subtitle">We invite your inquiries, private dining requests, and feedback.</p>
        </div>
      </section>

      <section className="section fade">
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
            <div className="card" style={{ padding: '2.5rem', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
              <span className="section-subtitle">Visit & Reach</span>
              <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--text)', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
                Get in Touch
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2rem' }}>
                <div>
                  <span className="muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '0.2rem' }}>Location</span>
                  <a href="https://maps.google.com/?q=Karen,+Nairobi,+Kenya" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)', fontSize: '1.05rem', textDecoration: 'underline' }}>Karen, Nairobi, Kenya</a>
                </div>
                <div>
                  <span className="muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '0.2rem' }}>Telephone</span>
                  <a href={`tel:${site?.phone || '+254712345678'}`} style={{ color: 'var(--text)', fontSize: '1.05rem', textDecoration: 'none' }}>{site?.phone || '+254 712 345 678'}</a>
                </div>
                <div>
                  <span className="muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '0.2rem' }}>Email</span>
                  <a href={`mailto:${site?.email || 'reservations@emberandoak.co.ke'}`} style={{ color: 'var(--text)', fontSize: '1.05rem', textDecoration: 'none' }}>{site?.email || 'reservations@emberandoak.co.ke'}</a>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                <span className="muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '0.8rem' }}>Opening Hours</span>
                {site?.hours && site.hours.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {site.hours.map((h, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                        <span style={{ color: 'var(--text)' }}>{h.day}</span>
                        <span className="muted">{h.closed ? 'Closed' : `${h.opens} - ${h.closes}`}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="muted" style={{ fontSize: '0.9rem' }}>Tue - Thu: 17:00 - 22:00<br/>Fri - Sat: 12:00 - 23:00<br/>Sun: 12:00 - 21:00<br/>Mon: Closed</p>
                )}
              </div>
              
              <a 
                href={`https://wa.me/254712345678?text=Hello%20Ember%20%26%20Oak,%20I%20would%20like%20to%20inquire...`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ background: '#25D366', color: '#fff', width: '100%', textAlign: 'center', display: 'block', fontWeight: '600', padding: '0.9rem' }}
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="card" style={{ padding: '2.5rem', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
              <span className="section-subtitle">Enquiry Form</span>
              <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--text)', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
                Send a Message
              </h3>

              {sent ? (
                <div style={{ padding: '3rem 1rem', textAlign: 'center' }}>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--gold)', fontSize: '1.6rem', marginBottom: '0.8rem' }}>Message Received</h4>
                  <p className="muted">Thank you for reaching out. Our concierge in Karen, Nairobi will get back to you shortly.</p>
                  <button onClick={() => setSent(false)} className="btn btn-ghost" style={{ marginTop: '1.5rem' }}>Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="form">
                  <div>
                    <label className="muted" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Your Name</label>
                    <input 
                      type="text" 
                      className="field"
                      required
                      placeholder="e.g. Amina Kariuki"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="muted" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
                    <input 
                      type="email" 
                      className="field"
                      required
                      placeholder="amina@example.com"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="muted" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Kenyan Phone Number</label>
                    <input 
                      type="tel" 
                      className="field"
                      placeholder="+254 712 345 678"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="muted" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Message</label>
                    <textarea 
                      className="field"
                      rows="4"
                      required
                      placeholder="How can we assist your dining experience?"
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Send Message</button>
                </form>
              )}
            </div>
          </div>

          <div className="card" style={{ padding: '2rem', background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
            <span className="section-subtitle" style={{ textAlign: 'center', display: 'block', marginBottom: '0.5rem' }}>Map Location</span>
            <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--text)', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
              Find Us in Karen, Nairobi
            </h3>
            <div style={{ width: '100%', height: '400px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)' }}>
              <iframe
                title="Ember & Oak Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15958.995067253573!2d36.7088!3d-1.3197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1b747372b647%3A0x6e768e16bc0b62e4!2sKaren%2C%20Nairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1650000000000!5m2!1sen!2ske"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}