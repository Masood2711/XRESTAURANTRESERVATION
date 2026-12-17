
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://restaurantdata.onrender.com";

function SearchBar() {
  const navigate = useNavigate();

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [stateOpen, setStateOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [error, setError] = useState("");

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
      <div
        className="search-field custom-dropdown"
        id="state"
        onClick={() => setStateOpen(!stateOpen)}
      >
        <label>Select State</label>

        <div className="dropdown-selected">
          {selectedState || (loadingStates ? "Loading states..." : "Choose a state")}
          <span>▾</span>
        </div>

        {stateOpen && (
          <ul className="dropdown-options">
            {states.map((state) => (
              <li
                key={state}
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedState(state);
                  setStateOpen(false);
                  setCityOpen(false);
                }}
              >
                {state}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div
        className={`search-field custom-dropdown ${!selectedState ? "disabled-dropdown" : ""}`}
        id="city"
        onClick={() => {
          if (selectedState) {
            setCityOpen(!cityOpen);
          }
        }}
      >
        <label>Select City</label>

        <div className="dropdown-selected">
          {selectedCity ||
            (loadingCities
              ? "Loading cities..."
              : selectedState
              ? "Choose a city"
              : "Select a state first")}
          <span>▾</span>
        </div>

        {cityOpen && (
          <ul className="dropdown-options">
            {loadingCities && <li>Loading cities...</li>}

            {!loadingCities &&
              cities.map((city) => (
                <li
                  key={city}
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedCity(city);
                    setCityOpen(false);
                  }}
                >
                  {city}
                </li>
              ))}

            {!loadingCities && cities.length === 0 && (
              <li>No cities available</li>
            )}
          </ul>
      )}
      </div>

      <button type="submit" id="searchBtn">
        Search
      </button>

      {error && <p className="error-message">{error}</p>}
    </form>
  );
}

export default SearchBar;
