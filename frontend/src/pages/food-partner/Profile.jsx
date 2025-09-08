import React from 'react'
import {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import '../../styles/profile.css'
import axios from 'axios'

const Profile = () => {
  const { id } = useParams()
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([])

  useEffect(() => {
    axios.get(`http://localhost:4000/api/food-partner/${id}`, {
        withCredentials: true}
    ).then(response => {
        setProfile(response.data.foodPartner)
        setVideos(response.data.foodPartner.foodItems || [])
    })
  }, [id]);

  return (
    <div className="partner-profile">
      <header className="profile-header">
        <div className="profile-top">
          
            <img className="avatar" src ="https://plus.unsplash.com/premium_photo-1756926015822-e31ce5c5ba8a?q=80&w=777&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Avatar" />


          <div className="profile-meta">
            <div className="chips">
              <span className="chip">{profile?.name || "No Name"} </span>
              <span className="chip">{profile?.address}</span>
            </div>

            <div className="profile-stats">
              <div className="stat">
                <div className="stat-label">total meals</div>
                <div className="stat-value">{profile?.totalMeals}</div>
              </div>
              <div className="stat">
                <div className="stat-label">customer serve</div>
                <div className="stat-value">{profile?.customersServed}</div>
              </div>
            </div>
          </div>
        </div>

        <hr className="divider" />
      </header>

      <main className="profile-content">
        <div style={{ padding: '0 1rem 1rem' }}>
          <div style={{ color: 'var(--muted)', marginBottom: '.5rem' }}>Partner ID: <strong>{id || 'N/A'}</strong></div>
        </div>

        <section className="video-grid" aria-label="videos">
          {videos.map((_, i) => (
            

                <video 
                className='profile-grid-video'
                style = {{ objectFit: 'cover', width: '100%', height: '100%' }}
                src = {_.video} muted></video>
            
          ))}
        </section>
      </main>
    </div>
  )
}

export default Profile