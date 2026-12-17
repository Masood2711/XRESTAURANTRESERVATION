
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://restaurantdata.onrender.com";

function SearchBar() {
  const navigate = useNavigate();

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [error, setError] = useState("");

  // Fetch all states when the component loads
  useEffect(() => {
    const fetchStates = async () => {
      try {
        setLoadingStates(true);

        const response = await fetch(`${API_URL}/states`);

        if (!response.ok) {
          throw new Error("Unable to fetch states");
        }

        const data = await response.json();
        setStates(data);
      } catch (err) {
        setError("Failed to load states. Please try again.");
      } finally {
        setLoadingStates(false);
      }
    };

    fetchStates();
  }, []);

  // Fetch cities whenever the selected state changes
  useEffect(() => {
    if (!selectedState) {
      setCities([]);
      setSelectedCity("");
      return;
    }

    const fetchCities = async () => {
      try {
        setLoadingCities(true);
        setError("");
        setCities([]);
        setSelectedCity("");

        const response = await fetch(
          `${API_URL}/cities/${encodeURIComponent(selectedState)}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch cities");
        }

        const data = await response.json();
        setCities(data);
      } catch (err) {
        setError("Failed to load cities. Please try again.");
      } finally {
        setLoadingCities(false);
      }
    };

    fetchCities();
  }, [selectedState]);

  // Handle restaurant search
  const handleSearch = (event) => {
    event.preventDefault();

    if (!selectedState || !selectedCity) {
      setError("Please select both state and city.");
      return;
    }

    navigate("/search", {
      state: {
        selectedState,
        selectedCity,
      },
    });
  };

  return (
    <form className="search-box" onSubmit={handleSearch}>
      <div className="search-field" id="state">
        <label htmlFor="state-select">Select State</label>

        <select
          id="state-select"
          value={selectedState}
          onChange={(event) => setSelectedState(event.target.value)}
        >
          <option value="">
            {loadingStates ? "Loading states..." : "Choose a state"}
          </option>

          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>

      <div className="search-field" id="city">
        <label htmlFor="city-select">Select City</label>

        <select
          id="city-select"
          value={selectedCity}
          onChange={(event) => setSelectedCity(event.target.value)}
          disabled={!selectedState || loadingCities}
        >
          <option value="">
            {loadingCities ? "Loading cities..." : "Choose a city"}
          </option>

          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" id="searchBtn">
        Search
      </button>

      {error && <p className="error-message">{error}</p>}
    </form>
  );
}

export default SearchBar;
