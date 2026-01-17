import React from 'react'
import { Link } from 'react-router-dom'
import { FaCalendarCheck, FaPhone } from 'react-icons/fa'
import restauranfood from '../icons_assets/restauranfood.jpg';

const Hero = () => {
  return (
   <section className="hero">
    <div className="hero-container">
      <div className="hero-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>Experience the finest Mediterranean cuisine with a modern twist. Where tradition meets innovation in every dish.</p>
          
          <div className="hero-actions">
            <Link to="/reservations" className='reserve-btn'>
              <FaCalendarCheck /> Reserve a Table
            </Link>
            <a href="tel:+15551234567" className="phone-link">
              <FaPhone /> (555) 123-4567
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">20+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4.8</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
      </div>

      <div className="hero-image">
        <div className="hero-image-wrapper">
          <img src={restauranfood} alt="Delicious Mediterranean food from Little Lemon restaurant" />
          <div className="hero-image-overlay">
            <h4>Fresh Daily</h4>
            <p>Made with the finest Mediterranean ingredients</p>
          </div>
        </div>
      </div>
    </div>
   </section>
  )
};

export default Hero
