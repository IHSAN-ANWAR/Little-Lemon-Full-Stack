import React, { useState } from 'react';
import { FaTimes, FaCalendarAlt, FaClock, FaUsers, FaUser, FaEnvelope, FaPhone } from 'react-icons/fa';

const Reservations = () => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    occasion: 'Birthday',
    name: '',
    email: '',
    phone: ''
  });

  const [reservations, setReservations] = useState([
    {
      id: 1,
      name: 'John Smith',
      date: '2026-01-20',
      time: '19:00',
      guests: 4,
      occasion: 'Anniversary',
      phone: '(555) 123-4567',
      status: 'Confirmed'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      date: '2026-01-21',
      time: '18:00',
      guests: 2,
      occasion: 'Birthday',
      phone: '(555) 987-6543',
      status: 'Pending'
    },
    {
      id: 3,
      name: 'Mike Davis',
      date: '2026-01-22',
      time: '20:00',
      guests: 6,
      occasion: 'Business',
      phone: '(555) 456-7890',
      status: 'Confirmed'
    }
  ]);

  const [showTable, setShowTable] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add new reservation to the list
    const newReservation = {
      id: reservations.length + 1,
      name: formData.name,
      date: formData.date,
      time: formData.time,
      guests: parseInt(formData.guests),
      occasion: formData.occasion,
      phone: formData.phone,
      status: 'Pending'
    };

    setReservations([...reservations, newReservation]);
    
    // Reset form
    setFormData({
      date: '',
      time: '',
      guests: '2',
      occasion: 'Birthday',
      name: '',
      email: '',
      phone: ''
    });

    alert('Reservation submitted successfully!');
  };

  const handleStatusChange = (id, newStatus) => {
    setReservations(reservations.map(reservation => 
      reservation.id === id 
        ? { ...reservation, status: newStatus }
        : reservation
    ));
  };

  const handleDeleteReservation = (id) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      setReservations(reservations.filter(reservation => reservation.id !== id));
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <section className="reservations-page">
      <div className="reservations-container">
        <div className="reservations-header">
          <h1>Reserve a Table</h1>
          <p>Book your table at Little Lemon for an unforgettable dining experience</p>
          
          <div className="reservation-tabs">
            <button 
              className={`tab-btn ${!showTable ? 'active' : ''}`}
              onClick={() => setShowTable(false)}
            >
              Make Reservation
            </button>
            <button 
              className={`tab-btn ${showTable ? 'active' : ''}`}
              onClick={() => setShowTable(true)}
            >
              View Reservations ({reservations.length})
            </button>
          </div>
        </div>

        {!showTable ? (
          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Choose date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="time">Choose time</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                  <option value="22:00">10:00 PM</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="guests">Number of guests</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                >
                  <option value="1">1 guest</option>
                  <option value="2">2 guests</option>
                  <option value="3">3 guests</option>
                  <option value="4">4 guests</option>
                  <option value="5">5 guests</option>
                  <option value="6">6 guests</option>
                  <option value="7">7 guests</option>
                  <option value="8">8 guests</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="occasion">Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                >
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Business">Business</option>
                  <option value="Date Night">Date Night</option>
                  <option value="Family Dinner">Family Dinner</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 123-4567"
                required
              />
            </div>

            <button type="submit" className="submit-reservation">
              Make Your Reservation
            </button>
          </form>
        ) : (
          <div className="reservations-table-container">
            <div className="table-header">
              <h2>Current Reservations</h2>
              <p>Manage and view all restaurant reservations</p>
            </div>
            
            {reservations.length === 0 ? (
              <div className="no-reservations">
                <p>No reservations found.</p>
                <button 
                  className="make-reservation-btn"
                  onClick={() => setShowTable(false)}
                >
                  Make Your First Reservation
                </button>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="reservations-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Guests</th>
                      <th>Occasion</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((reservation) => (
                      <tr key={reservation.id}>
                        <td className="name-cell">{reservation.name}</td>
                        <td className="date-cell">{formatDate(reservation.date)}</td>
                        <td className="time-cell">{formatTime(reservation.time)}</td>
                        <td className="guests-cell">{reservation.guests}</td>
                        <td className="occasion-cell">{reservation.occasion}</td>
                        <td className="phone-cell">{reservation.phone}</td>
                        <td className="status-cell">
                          <select
                            value={reservation.status}
                            onChange={(e) => handleStatusChange(reservation.id, e.target.value)}
                            className={`status-select ${reservation.status.toLowerCase()}`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Cancelled">Cancelled</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>
                        <td className="actions-cell">
                          <button
                            className="delete-btn"
                            onClick={() => handleDeleteReservation(reservation.id)}
                            title="Cancel Reservation"
                          >
                            <FaTimes />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Reservations;