import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaYelp 
} from 'react-icons/fa';
import logo from '../icons_assets/Logo.svg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Logo and Description */}
          <div className="footer-section">
            <div className="footer-logo">
              <img src={logo} alt="Little Lemon Logo" />
            </div>
            <p className="footer-description">
              We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Yelp"><FaYelp /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/reservations">Reservations</Link></li>
              <li><Link to="/order-online">Order Online</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact Us</h3>
            <ul className="footer-links">
              <li>
                <a href="tel:+15551234567">
                  <FaPhone /> (555) 123-4567
                </a>
              </li>
              <li>
                <a href="mailto:info@littlelemon.com">
                  <FaEnvelope /> info@littlelemon.com
                </a>
              </li>
              <li>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                  <FaMapMarkerAlt /> 123 Main Street, Chicago, IL 60601
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="footer-section">
            <h3>Hours</h3>
            <div className="hours-info">
              <div className="hours-item">
                <span className="day">Monday - Thursday</span>
                <span className="time">11:00 AM - 10:00 PM</span>
              </div>
              <div className="hours-item">
                <span className="day">Friday - Saturday</span>
                <span className="time">11:00 AM - 11:00 PM</span>
              </div>
              <div className="hours-item">
                <span className="day">Sunday</span>
                <span className="time">12:00 PM - 9:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2026 Little Lemon Restaurant. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;