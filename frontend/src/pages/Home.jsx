import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../context/SiteContext'
import api from '../api'
import DishCard from '../components/DishCard'
import Loader from '../components/Loader'

export default function Home() {
  const { site } = useSite()
  const [featuredDishes, setFeaturedDishes] = useState([])
  const [loadingMenu, setLoadingMenu] = useState(true)

  useEffect(() => {
    api.get('/menu/')
      .then(res => {
        const allItems = []
        res.data.categories.forEach(c => {
          c.items.forEach(i => {
            if (i.featured) allItems.push(i)
          })
        })
        setFeaturedDishes(allItems)
        setLoadingMenu(false)
      })
      .catch(() => setLoadingMenu(false))
  }, [])

  const todayWeekday = (new Date().getDay() + 6) % 7

  return (
    <div>
      <section className="hero fade" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop)' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">Exquisite Kenyan Wood-Fired Cuisine</span>
          <h1 className="hero-title">{site ? site.name : 'Ember & Oak'}</h1>
          <p className="hero-subtitle">{site ? site.tagline : 'Wood-fired cooking, slow evenings, and rich heritage flavors.'}</p>
          <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/reserve" className="btn btn-primary">Reserve a Table</Link>
            <Link to="/menu" className="btn btn-ghost">Explore Menu</Link>
          </div>
        </div>
      </section>

      <section className="section fade">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Chef's Selection</span>
            <h2 className="section-title">Tonight's Favourites</h2>
            <p className="muted">Crafted over open flames with indigenous Kenyan seasoning and world-class culinary mastery.</p>
          </div>
          {loadingMenu ? <Loader /> : (
            <div className="grid">
              {featuredDishes.slice(0, 3).map(item => (
                <DishCard key={item.id} item={item} />
              ))}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link to="/menu" className="btn btn-ghost">View Full Menu & Wine List</Link>
          </div>
        </div>
      </section>

      <section className="section fade" style={{ background: 'var(--card-bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <span className="section-subtitle">Philosophy</span>
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>The Hearth & Craft</h2>
          <p className="muted" style={{ fontSize: '1.2rem', lineHeight: '1.9', fontStyle: 'italic' }}>
            "{site ? site.about : ''}"
          </p>
          <div style={{ marginTop: '2.5rem' }}>
            <Link to="/story" className="btn btn-ghost">Discover Our Story</Link>
          </div>
        </div>
      </section>

      <section className="section fade">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Welcome</span>
            <h2 className="section-title">Opening Hours</h2>
            <p className="muted">Join us for unforgettable lunches and candlelit wood-fired dinners.</p>
          </div>
          <div className="hours-container">
            {site && site.hours.map(h => {
              const isToday = h.weekday === todayWeekday
              return (
                <div key={h.weekday} className={`hour-row ${isToday ? 'today' : ''}`}>
                  <span style={{ color: isToday ? 'var(--gold)' : 'var(--text)', fontWeight: isToday ? '700' : '500' }}>
                    {h.day} {isToday && '(Today)'}
                  </span>
                  <span className="muted" style={{ color: isToday ? 'var(--gold)' : 'var(--muted)' }}>
                    {h.closed ? 'Closed' : `${h.opens} — ${h.closes}`}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}