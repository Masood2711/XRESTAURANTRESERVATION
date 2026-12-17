
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    setBookings(savedBookings);
  }, []);

  return (
    <div className="page-container">
      <nav className="navbar">
        <Link to="/" className="logo">XRestaurant</Link>
        <Link to="/">Home</Link>
      </nav>

      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <p>You haven't made any reservations yet.</p>
      ) : (
        bookings.map((booking, index) => (
          <div className="restaurant-card" key={index}>
            <h3>{booking.restaurantName}</h3>
            <p>Reservation Date: {booking.date}</p>
            <p>Reservation Time: {booking.time}</p>
          </div>
        ))
      )}

      <Link to="/">Find Restaurants</Link>
    </div>
  );
}

export default MyBookings;
