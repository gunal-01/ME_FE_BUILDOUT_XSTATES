import React, { useEffect, useState } from 'react';
import axios from 'axios';

const App = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setError(null);
        const response = await axios.get(
          'https://crio-location-selector.onrender.com/countries'
        );
        setCountries(response.data);
      } catch (err) {
        console.error(err);
        setCountries([]);
        setError('Failed to fetch countries.');
      }
    };
    fetchCountries();
  }, []);

  const handleCountryChange = async (e) => {
    const country = e.target.value;
    setSelectedCountry(country);
    setSelectedState('');
    setSelectedCity('');
    setStates([]);
    setCities([]);
    try {
      setError(null); // Reset error state
      const response = await axios.get(
        `https://crio-location-selector.onrender.com/country=${country}/states`
      ); // Corrected endpoint
      setStates(response.data);
    } catch (err) {
      console.error(err); // Log the error for debugging
      setStates([]);
      setError('Failed to fetch states.');
    }
  };

  const handleStateChange = async (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setSelectedCity('');
    setCities([]);
    try {
      setError(null); // Reset error state
      const response = await axios.get(
        `https://crio-location-selector.onrender.com/country=${selectedCountry}/state=${state}/cities`
      ); // Corrected endpoint
      setCities(response.data);
    } catch (err) {
      console.error(err); // Log the error for debugging
      setCities([]);
      setError('Failed to fetch cities.');
    }
  };

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
  };

  return (
    <div style={{ padding: '2rem', position: 'absolute', top: 0, left: 0, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ marginBottom: '1rem' }}>Select Location</h2>
      
      <div style={{ display: 'flex', gap: '1rem' }}>
        {/* Country Dropdown */}
        <select
          onChange={handleCountryChange}
          value={selectedCountry}
          style={{ height: '30px' }}
          disabled={error === 'Failed to fetch countries.'}
        >
          <option value="" key="select-country">Select Country</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        {/* State Dropdown */}
        <select
          onChange={handleStateChange}
          value={selectedState}
          disabled={!selectedCountry || error === 'Failed to fetch states.'}
          style={{ height: '30px' }}
        >
          <option value="" key="select-state">Select State</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        {/* City Dropdown */}
        <select
          onChange={handleCityChange}
          value={selectedCity}
          disabled={!selectedState || error === 'Failed to fetch cities.'}
          style={{ height: '30px' }}
        >
          <option value="" key="select-city">Select City</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Final Selected Message */}
      {selectedCountry && selectedState && selectedCity && (
        <h3 style={{ marginTop: '1rem' }}>
          You selected {selectedCity}, {selectedState}, {selectedCountry}
        </h3>
      )}

      {/* Error Handling */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default App;
