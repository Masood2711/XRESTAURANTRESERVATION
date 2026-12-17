
import React, { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";

const API_URL = "https://restaurantdata.onrender.com";

function Search() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedState = location.state?.selectedState;
  const selectedCity = location.state?.selectedCity;

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");

  const today = new Date();
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const minDate = formatDate(today);

  const lastDate = new Date(today);
  lastDate.setDate(lastDate.getDate() + 7);
  const maxDate = formatDate(lastDate);

  const timeSlots = {
    Morning: ["09:00 AM", "10:00 AM", "11:00 AM"],
    Afternoon: ["12:00 PM", "01:00 PM", "02:00 PM"],
    Evening: ["05:00 PM", "06:00 PM", "07:00 PM"],
  };

  useEffect(() => {
    if (!selectedState || !selectedCity) return;

    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          state: selectedState,
          city: selectedCity,
        });

        const response = await fetch(
          `${API_URL}/restaurants?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch restaurants");
        }

        const data = await response.json();
        setRestaurants(data);
      } catch (err) {
        setError("Unable to load restaurants. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [selectedState, selectedCity]);

  const openBooking = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setBookingDate("");
    setBookingTime("");
  };

  const confirmBooking = () => {
    if (!bookingDate || !bookingTime) {
      alert("Please select a date and time slot.");
      return;
    }

    const booking = {
      ...selectedRestaurant,
      bookingDate: new Date(`${bookingDate}T00:00:00`).toISOString(),
      bookingTime,
      bookingEmail: "",
    };

    const existingBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    existingBookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(existingBookings));

    setSelectedRestaurant(null);
    navigate("/my-bookings");
  };

  if (!selectedState || !selectedCity) {
    return (
      <div className="page-container">
        <h1>Please search for a restaurant first.</h1>
        <Link to="/">Go to Home</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <nav className="navbar">
        <Link to="/" className="logo">XRestaurant</Link>
        <Link to="/my-bookings">My Bookings</Link>
      </nav>

      <h1>
        {restaurants.length} restaurants available in {selectedCity}
      </h1>

      {loading && (
        <p className="loading-message">
          Loading restaurants... Please wait.
        </p>
      )}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && restaurants.length === 0 && (
        <p>No restaurants available in this city.</p>
      )}

      <div className="restaurant-list">
        {restaurants.map((restaurant, index) => (
          <div className="restaurant-card" key={index}>
            <h3>{restaurant.restaurantName}</h3>

            <p><strong>Address:</strong> {restaurant.address}</p>
            <p><strong>City:</strong> {restaurant.city}</p>
            <p><strong>State:</strong> {restaurant.state}</p>
            <p><strong>Overall Rating:</strong> ⭐ {restaurant.rating}</p>

            <button
              type="button"
              onClick={() => openBooking(restaurant)}
            >
              Book FREE Reservation
            </button>
          </div>
        ))}
      </div>

      <Link to="/" className="back-link">Back to Home</Link>

      {selectedRestaurant && (
        <div className="booking-overlay">
          <div className="booking-modal">
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedRestaurant(null)}
            >
              ×
            </button>

            <h2>Book Your Reservation</h2>

            <h3>{selectedRestaurant.restaurantName}</h3>

            <p>{selectedRestaurant.address}</p>

            <div className="booking-date-section">
              <label htmlFor="booking-date">Choose Reservation Date</label>

              <input
                id="booking-date"
                type="date"
                min={minDate}
                max={maxDate}
                value={bookingDate}
                onChange={(event) => {
                  setBookingDate(event.target.value);
                  setBookingTime("");
                }}
              />
            </div>

            <div className="time-section">
              <p>Today</p>

              <p>Morning</p>
              <div className="time-slots">
                {timeSlots.Morning.map((time) => (
                  <button
                    type="button"
                    key={time}
                    className={bookingTime === time ? "selected-time" : "time-button"}
                    onClick={() => setBookingTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>

              <p>Afternoon</p>
              <div className="time-slots">
                {timeSlots.Afternoon.map((time) => (
                  <button
                    type="button"
                    key={time}
                    className={bookingTime === time ? "selected-time" : "time-button"}
                    onClick={() => setBookingTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>

              <p>Evening</p>
              <div className="time-slots">
                {timeSlots.Evening.map((time) => (
                  <button
                    type="button"
                    key={time}
                    className={bookingTime === time ? "selected-time" : "time-button"}
                    onClick={() => setBookingTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="confirm-booking"
              onClick={confirmBooking}
              disabled={!bookingDate || !bookingTime}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
