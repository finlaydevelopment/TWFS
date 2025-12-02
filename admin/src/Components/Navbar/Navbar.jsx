import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import navProfile from '../../assets/navprofile.png'

const logout = () => {
  localStorage.removeItem('auth-token');
  window.location.href = '/admin/login';
};

const Navbar = () => {
  return (
    <div className='navbar'>
        <Link to={'/'} style={{textDecoration: "none"}}>
          <img src={logo} alt="" className="nav-logo" />
        </Link>
        <Link to={'/'} style={{textDecoration: "none"}}>
          <h1>ADMIN PANNEL</h1>
        </Link>
        <img onClick={logout} src={navProfile} alt="" className='nav-profile'/>
    </div>
  )
}

export default Navbar