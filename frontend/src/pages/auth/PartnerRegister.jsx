import React from 'react'
import { Link } from 'react-router-dom'
import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

 const PartnerRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;
    const response = await axios.post("http://localhost:4000/api/auth/foodpartner/register", {
      name: businessName,
      contactName,
      phone,
      email,
      password,
      address
      },{
        withCredentials: true })
        .then(response => {
          console.log(response.data);
          navigate("/create-food/login");
        })
        .catch(error => {
          console.error('There was an error!', error);
        });
    };
  return (
    <div className="auth-page">
      <div className="auth-card" role="main">
        <header className="auth-header">
          <h2 className="auth-title">Partner registration</h2>
          <p className="auth-desc">Register your business to start receiving orders.</p>
        </header>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="label">Business name</label>
            <input className="input" name="businessName" placeholder="e.g. Spice Hub" />
          </div>

          <div className="field">
            <label className="label">Contact name</label>
            <input className="input" name="contactName" placeholder="Owner / Manager name" />
          </div>

          <div className="field">
            <label className="label">Phone</label>
            <input className="input" name="phone" type="tel" placeholder="+1 555 555 5555" />
          </div>

          <div className="field">
            <label className="label">Email</label>
            <input className="input" name="email" type="email" placeholder="owner@example.com" />
          </div>

          <div className="field">
            <label className="label">Password</label>
            <input className="input" name="password" type="password" placeholder="••••••••" />
          </div>

          <div className="field">
            <label className="label">Address</label>
            <textarea className="input" name="address" rows="3" placeholder="Street, city, postcode"></textarea>
          </div>

          <div className="actions">
            <button className="btn" type="submit">Register</button>
            <button className="btn ghost" type="button">Help</button>
          </div>

          <div className="form-foot">
            <span className="small">Already registered? <Link className="link" to="/food-partner/login">Sign in</Link></span>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PartnerRegister
