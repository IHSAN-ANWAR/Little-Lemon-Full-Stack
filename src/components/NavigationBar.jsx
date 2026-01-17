import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaHome, FaInfoCircle, FaUtensils, FaCalendarCheck, FaShoppingBag, FaSignInAlt } from 'react-icons/fa'
import logo from '../icons_assets/Logo.svg';

const NavigationBar = () => {
  const location = useLocation();

  return (
    <nav className="navigation-bar">
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Little Lemon Logo" />
        </Link>
      </div>
      <div className="page-links">
        <ul>
          <li className={location.pathname === '/' ? 'active' : ''}>
            <Link to="/"><FaHome /> Home</Link>
          </li>
          <li className={location.pathname === '/about' ? 'active' : ''}>
            <Link to="/about"><FaInfoCircle /> About</Link>
          </li>
          <li className={location.pathname === '/menu' ? 'active' : ''}>
            <Link to="/menu"><FaUtensils /> Menu</Link>
          </li>
          <li className={location.pathname === '/reservations' ? 'active' : ''}>
            <Link to="/reservations"><FaCalendarCheck /> Reservations</Link>
          </li>
          <li className={location.pathname === '/order-online' ? 'active' : ''}>
            <Link to="/order-online"><FaShoppingBag /> Order Online</Link>
          </li>
          <li className={location.pathname === '/login' ? 'active' : ''}>
            <Link to="/login"><FaSignInAlt /> Login</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default NavigationBar
