import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import UserRegister from '../pages/auth/UserRegister'
import UserLogin from '../pages/auth/UserLogin'
import PartnerRegister from '../pages/auth/PartnerRegister'
import PartnerLogin from '../pages/auth/PartnerLogin'
import Home from '../pages/Home.jsx'
import CreateFood from '../pages/food-partner/CreateFood.jsx'
import Profile from '../pages/food-partner/Profile'
import Reel from '../pages/general/Reel.jsx'
import Saved from '../pages/general/Saved'

export const AppRoutes = () => {
  return (
    <Router>
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/user/register" element={<UserRegister/>} />
            <Route path="/user/login" element={<UserLogin/>} />
            <Route path="/food-partner/register" element={<PartnerRegister/>} />
            <Route path="/food-partner/login" element={<PartnerLogin/>} />
            <Route path="/create-food" element={<CreateFood/> } />
            <Route path="/food-partner/profile" element={<Profile/>} />
            <Route path="/food-partner/:id" element={<Profile/>} />
            <Route path ="/reel" element={<Reel/>} />
            <Route path ="/saved" element={<Saved/>} />
        </Routes>
    </Router>
  )
}

export default AppRoutes