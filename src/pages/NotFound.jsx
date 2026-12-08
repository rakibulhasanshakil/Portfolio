import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container">
      <div className="section-header center" style={{ padding: '80px 0' }}>
        <span className="section-eyebrow">Error 404</span>
        <h2 className="section-title">Page not found</h2>
        <p className="section-subtitle" style={{ marginBottom: 28 }}>The page you requested does not exist.</p>
        <Link to="/" className="btn">Back to home</Link>
      </div>
    </section>
  )
}
