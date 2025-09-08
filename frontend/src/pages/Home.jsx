import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/auth.css'

const Home = () => {
  return (
    <div className="auth-page">
      <div className="auth-card" role="main">
        <header className="auth-header">
          <h1 className="auth-title">Welcome</h1>
          <p className="auth-desc">Choose how you'd like to join us.</p>
        </header>

        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <Link className="btn" to="/user/register">Register as a user</Link>
          <Link className="btn ghost" to="/food-partner/register">Register as a food partner</Link>
          <div className="form-foot">
            <span className="small">Already registered? <Link className="link" to="/user/login">User login</Link> • <Link className="link" to="/food-partner/login">Partner login</Link></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
