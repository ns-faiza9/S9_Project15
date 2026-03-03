import React, { useState, useEffect } from 'react';
import { fetchWeather, geocodeCity } from '../services/api';

const UserDashboard = () => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchCity, setSearchCity] = useState('');
    const [currentLocation, setCurrentLocation] = useState('London, UK');
    const [error, setError] = useState('');

    const loadWeather = (lat, lon, label) => {
        setLoading(true);
        setError('');
        fetchWeather(lat, lon)
            .then(data => {
                setWeather(data.current_weather);
                setCurrentLocation(label);
            })
            .catch(err => setError('Failed to fetch weather data.'))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        // Default: London
        loadWeather(51.5074, -0.1278, 'London, UK');
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchCity.trim()) return;

        setLoading(true);
        setError('');
        try {
            const result = await geocodeCity(searchCity);
            if (result) {
                loadWeather(result.latitude, result.longitude, `${result.name}, ${result.country || ''}`);
            } else {
                setError('City not found. Please try another name.');
                setLoading(false);
            }
        } catch (err) {
            setError('Geocoding failed. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem' }}>
                    <input
                        type="text"
                        className="role-select"
                        style={{ flex: 1, height: 'auto', padding: '0.8rem' }}
                        placeholder="Search city weather..."
                        value={searchCity}
                        onChange={(e) => setSearchCity(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary" style={{ width: 'auto', padding: '0 1.5rem' }}>
                        Search
                    </button>
                </form>
                {error && <p style={{ color: '#ff4d4d', marginTop: '1rem', textAlign: 'center' }}>{error}</p>}
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>Loading weather report...</div>
            ) : weather && (
                <div className="weather-card glass-card">
                    <h2>Current Weather Report</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{currentLocation}</p>
                    <div className="temp">{weather.temperature}°C</div>
                    <p style={{ fontSize: '1.2rem' }}>Wind Speed: {weather.windspeed} km/h</p>
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
