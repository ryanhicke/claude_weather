// OpenWeatherMap API Configuration
const API_KEY = 'your_api_key_here'; // Replace with your actual API key
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const zipInput = document.getElementById('zipInput');
const searchBtn = document.getElementById('searchBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const errorDisplay = document.getElementById('errorDisplay');
const loadingDisplay = document.getElementById('loadingDisplay');

// Weather data display elements
const cityNameEl = document.getElementById('cityName');
const zipCodeEl = document.getElementById('zipCode');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const feelsLikeEl = document.getElementById('feelsLike');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');
const weatherIconEl = document.getElementById('weatherIcon');
const errorMessageEl = document.getElementById('errorMessage');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
zipInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Only allow numeric input for ZIP code
zipInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '');
});

/**
 * Handle the weather search
 */
async function handleSearch() {
    const zipCode = zipInput.value.trim();
    
    // Validate ZIP code
    if (!validateZipCode(zipCode)) {
        showError('Please enter a valid 5-digit US ZIP code');
        return;
    }
    
    // Fetch weather data
    await fetchWeatherData(zipCode);
}

/**
 * Validate ZIP code format
 * @param {string} zip - ZIP code to validate
 * @returns {boolean} - Whether the ZIP code is valid
 */
function validateZipCode(zip) {
    const zipRegex = /^\d{5}$/;
    return zipRegex.test(zip);
}

/**
 * Fetch weather data from OpenWeatherMap API
 * @param {string} zipCode - ZIP code to fetch weather for
 */
async function fetchWeatherData(zipCode) {
    // Show loading state
    showLoading();
    
    try {
        // Construct API URL
        const url = `${API_BASE_URL}?zip=${zipCode},US&appid=${API_KEY}&units=imperial`;
        
        // Fetch data
        const response = await fetch(url);
        
        // Check if response is ok
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('ZIP code not found. Please check and try again.');
            } else if (response.status === 401) {
                throw new Error('API key invalid. Please check your configuration.');
            } else {
                throw new Error('Unable to fetch weather data. Please try again.');
            }
        }
        
        const data = await response.json();
        
        // Display weather data
        displayWeatherData(data, zipCode);
        
    } catch (error) {
        console.error('Error fetching weather data:', error);
        showError(error.message || 'An error occurred while fetching weather data');
    }
}

/**
 * Display weather data on the page
 * @param {object} data - Weather data from API
 * @param {string} zipCode - ZIP code that was searched
 */
function displayWeatherData(data, zipCode) {
    // Hide loading and error displays
    hideLoading();
    hideError();
    
    // Populate weather data
    cityNameEl.textContent = `${data.name}`;
    zipCodeEl.textContent = `ZIP ${zipCode}`;
    temperatureEl.textContent = Math.round(data.main.temp);
    descriptionEl.textContent = data.weather[0].description;
    feelsLikeEl.textContent = `${Math.round(data.main.feels_like)}°F`;
    humidityEl.textContent = `${data.main.humidity}%`;
    windSpeedEl.textContent = `${Math.round(data.wind.speed)} mph`;
    
    // Set weather icon
    const iconCode = data.weather[0].icon;
    weatherIconEl.textContent = getWeatherEmoji(iconCode, data.weather[0].main);
    
    // Show weather display with animation
    weatherDisplay.classList.remove('hidden');
}

/**
 * Get weather emoji based on icon code
 * @param {string} iconCode - Weather icon code from API
 * @param {string} mainWeather - Main weather condition
 * @returns {string} - Weather emoji
 */
function getWeatherEmoji(iconCode, mainWeather) {
    const weatherEmojis = {
        '01d': '☀️',  // clear sky day
        '01n': '🌙',  // clear sky night
        '02d': '⛅',  // few clouds day
        '02n': '☁️',  // few clouds night
        '03d': '☁️',  // scattered clouds
        '03n': '☁️',  // scattered clouds
        '04d': '☁️',  // broken clouds
        '04n': '☁️',  // broken clouds
        '09d': '🌧️',  // shower rain
        '09n': '🌧️',  // shower rain
        '10d': '🌦️',  // rain day
        '10n': '🌧️',  // rain night
        '11d': '⛈️',  // thunderstorm
        '11n': '⛈️',  // thunderstorm
        '13d': '❄️',  // snow
        '13n': '❄️',  // snow
        '50d': '🌫️',  // mist
        '50n': '🌫️',  // mist
    };
    
    return weatherEmojis[iconCode] || '🌤️';
}

/**
 * Show loading state
 */
function showLoading() {
    loadingDisplay.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
    errorDisplay.classList.add('hidden');
}

/**
 * Hide loading state
 */
function hideLoading() {
    loadingDisplay.classList.add('hidden');
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    hideLoading();
    weatherDisplay.classList.add('hidden');
    errorMessageEl.textContent = message;
    errorDisplay.classList.remove('hidden');
}

/**
 * Hide error message
 */
function hideError() {
    errorDisplay.classList.add('hidden');
}

// Auto-focus on input when page loads
window.addEventListener('load', () => {
    zipInput.focus();
});
