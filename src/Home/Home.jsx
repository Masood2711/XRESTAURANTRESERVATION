
import React from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar/SearchBar";

function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <h2 className="logo">XRestaurant</h2>

        <div className="nav-links">
          <a href="#find-restaurants">Find Restaurants</a>
          <a href="#locations">Locations</a>
          <Link to="/my-bookings">Reservations</Link>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-subtitle">DISCOVER GREAT FOOD</p>

          <h1>
            Find the perfect restaurant
            <br />
            for your next dining experience.
          </h1>

          <p className="hero-description">
            Discover restaurants across the USA and reserve
            your table with ease.
          </p>
        </div>

        <div id="find-restaurants">
          <SearchBar />
        </div>
      </section>

      <footer className="home-footer">
        <p>© 2026 XRestaurantReservation. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
