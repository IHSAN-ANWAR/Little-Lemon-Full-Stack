import React from 'react';
import marioAdrian from '../icons_assets/Mario and Adrian A.jpg';
import restaurantChef from '../icons_assets/restaurant chef B.jpg';
import { FaMapMarkerAlt, FaPhone, FaClock, FaDirections, FaParking } from 'react-icons/fa';

const About = () => {
  return (
    <section className="about-page">
      <div className="about-container">
        <div className="about-content">
          <h1>About Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            Little Lemon is a charming neighborhood bistro that serves simple food 
            and classic cocktails in a lively but casual environment. The restaurant 
            features a locally-sourced menu with daily specials.
          </p>
          <p>
            We are a family owned Mediterranean restaurant, focused on traditional 
            recipes served with a modern twist. Our chefs Mario and Adrian have been 
            perfecting their craft for over 20 years, bringing authentic flavors 
            from the Mediterranean to Chicago.
          </p>
          <p>
            Our commitment to quality ingredients and exceptional service has made 
            us a beloved part of the Chicago dining scene. We believe that great 
            food brings people together, and we're honored to be part of your 
            special moments.
          </p>
        </div>
        <div className="about-images">
          <img src={marioAdrian} alt="Mario and Adrian" className="chef-image-1" />
          <img src={restaurantChef} alt="Restaurant Chef" className="chef-image-2" />
        </div>
      </div>
      
      <div className="location-section">
        <div className="location-container">
          <h2>Visit Us</h2>
          <p>Come experience authentic Mediterranean cuisine in the heart of Chicago</p>
          
          <div className="location-content">
            <div className="location-info">
              <div className="info-card">
                <div className="info-header">
                  <FaMapMarkerAlt className="info-icon" />
                  <h3>Location</h3>
                </div>
                <p>123 Main Street</p>
                <p>Chicago, IL 60601</p>
                <p>Lincoln Park Neighborhood</p>
              </div>
              
              <div className="info-card">
                <div className="info-header">
                  <FaPhone className="info-icon" />
                  <h3>Contact</h3>
                </div>
                <p>Phone: (555) 123-4567</p>
                <p>Email: info@littlelemon.com</p>
                <p>Reservations: (555) 123-LEMON</p>
              </div>
              
              <div className="info-card">
                <div className="info-header">
                  <FaClock className="info-icon" />
                  <h3>Hours</h3>
                </div>
                <div className="hours-list">
                  <div className="hours-row">
                    <span>Monday - Thursday</span>
                    <span>11:00 AM - 10:00 PM</span>
                  </div>
                  <div className="hours-row">
                    <span>Friday - Saturday</span>
                    <span>11:00 AM - 11:00 PM</span>
                  </div>
                  <div className="hours-row">
                    <span>Sunday</span>
                    <span>12:00 PM - 9:00 PM</span>
                  </div>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-header">
                  <FaParking className="info-icon" />
                  <h3>Parking & Directions</h3>
                </div>
                <p>Free street parking available</p>
                <p>Valet parking on weekends</p>
                <p>2 blocks from Lincoln Park Zoo</p>
                <p>Near Red Line - Fullerton Station</p>
              </div>
            </div>
            
            <div className="location-map">
              <div className="map-placeholder">
                <FaMapMarkerAlt className="map-icon" />
                <h4>Little Lemon Restaurant</h4>
                <p>123 Main Street, Chicago, IL</p>
                <button className="directions-btn">
                  <FaDirections /> Get Directions
                </button>
              </div>
              
              <div className="location-features">
                <h4>What's Nearby</h4>
                <ul>
                  <li>Lincoln Park Zoo - 2 blocks</li>
                  <li>Lake Michigan - 5 minutes walk</li>
                  <li>DePaul University - 1 mile</li>
                  <li>Chicago History Museum - 3 blocks</li>
                  <li>North Avenue Beach - 10 minutes walk</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;