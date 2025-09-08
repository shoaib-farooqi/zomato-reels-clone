import React from 'react'
import { Link } from 'react-router-dom'
import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const UserRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const response = await axios.post("http://localhost:4000/api/auth/user/register", {
     fullName : firstName + " " + lastName,
      email,
      password
      },{
        withCredentials: true
      })
      console.log( response.data);
      navigate("/user/login")

    };

  return (
    <div className="auth-page">
      <div className="auth-card" role="main">
        <header className="auth-header">
          <h2 className="auth-title">Create your account</h2>
          <p className="auth-desc">Sign up as a user to order delicious food.</p>
        </header>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="label">First name</label>
            <input className="input" name="firstName" placeholder="Jane" />
          </div>

          <div className="field">
            <label className="label">Last name</label>
            <input className="input" name="lastName" placeholder="Doe" />
          </div>

          <div className="field">
            <label className="label">Email</label>
            <input className="input" name="email" type="email" placeholder="you@example.com" />
          </div>

          <div className="field">
            <label className="label">Password</label>
            <input className="input" name="password" type="password" placeholder="••••••••" />
          </div>

          <div className="actions">
            <button className="btn" type="submit">Create account</button>
            <button className="btn ghost" type="button">Sign in with Google</button>
          </div>

          <div className="form-foot">
            <span className="small">Already have an account? <Link className="link" to="/user/login">Sign in</Link></span>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserRegister
