
import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";

const API_URL = "https://restaurantdata.onrender.com";

function Search() {
  const location = useLocation();

  const selectedState = location.state?.selectedState;
  const selectedCity = location.state?.selectedCity;

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

            <button type="button">
              Book FREE Reservation
            </button>
          </div>
        ))}
      </div>

      <Link to="/" className="back-link">Back to Home</Link>
    </div>
  );
}

export default Search;
