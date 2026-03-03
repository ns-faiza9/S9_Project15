export const fetchProducts = async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
};

export const fetchWeather = async (lat = 51.5074, lon = -0.1278) => {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    if (!response.ok) throw new Error('Failed to fetch weather');
    return response.json();
};

export const geocodeCity = async (city) => {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    if (!response.ok) throw new Error('Failed to geocode city');
    const data = await response.json();
    return data.results ? data.results[0] : null;
};
