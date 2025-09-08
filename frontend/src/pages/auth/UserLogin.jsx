import React from 'react'
import { Link } from 'react-router-dom'
import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

 const UserLogin = () => {
  const navigate = useNavigate();
const handleSubmit = async (e) => {
  e.preventDefault();
  const email = e.target.email.value;
  const password = e.target.password.value;
  const response = await axios.post("http://localhost:4000/api/auth/user/login", {
    email,
    password
    },{
      withCredentials: true
    })
    console.log(response.data);
    navigate("/reel");
  };
  return (
    <div className="auth-page">
      <div className="auth-card" role="main">
        <header className="auth-header">
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-desc">Sign in to continue to your account.</p>
        </header>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="label">Email</label>
            <input className="input" name="email" type="email" placeholder="you@example.com" />
          </div>

          <div className="field">
            <label className="label">Password</label>
            <input className="input" name="password" type="password" placeholder="••••••••" />
          </div>

          <div className="actions">
            <button className="btn" type="submit">Sign in</button>
            <button className="btn ghost" type="button">Forgot?</button>
          </div>

          <div className="form-foot">
            <span className="small">New here? <Link className="link" to="/user/register">Create an account</Link></span>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserLogin
