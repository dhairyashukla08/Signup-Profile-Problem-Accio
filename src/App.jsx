import React from 'react'
import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Signup from './components/Signup'
import Profile from './components/Profile'
import "./App.css"

const App = () => {
  return (
    <Router>
      <div className="navbar">
        <div className="header-text">Header</div>
        <div className="nav-links">
         <Link style={{color: 'white', textDecoration: 'none', marginRight: '20px'}} to="/signup">Signup</Link>
         <Link style={{color: 'white', textDecoration: 'none'}} to="/profile">Profile</Link>
        </div>
      </div>
      <Routes>
        <Route path="/signup" element={<Signup/>} />
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/' element={<Signup/>}/>
      </Routes>
    </Router>
  )
}

export default App