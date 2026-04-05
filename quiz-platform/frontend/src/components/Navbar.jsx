import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(10,10,15,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #2a2a3e',
      height: '64px',
      display: 'flex', alignItems: 'center'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'linear-gradient(135deg, #6c63ff, #00d9ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px'
          }}>⚡</div>
          <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#e8e8f0' }}>QuizMaster</span>
        </Link>
        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { path: '/', label: 'Home' },
            { path: '/admin', label: 'Admin' }
          ].map(({ path, label }) => (
            <Link key={path} to={path} style={{
              padding: '7px 16px',
              borderRadius: '7px',
              fontSize: '0.9rem',
              fontWeight: 500,
              textDecoration: 'none',
              background: isActive(path) ? 'rgba(108,99,255,0.2)' : 'transparent',
              color: isActive(path) ? '#6c63ff' : '#888899',
              border: isActive(path) ? '1px solid rgba(108,99,255,0.3)' : '1px solid transparent',
              transition: 'all 0.2s'
            }}>{label}</Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
