# Weather Finder

A beautifully designed weather application that retrieves current weather conditions for any US zip code.

## Features

- 🌤️ Real-time weather data retrieval
- 📍 ZIP code-based location search
- 🎨 Modern, distinctive UI design
- 📱 Fully responsive layout
- 🌡️ Temperature, conditions, humidity, and wind speed
- ⚡ Fast and lightweight

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **API**: OpenWeatherMap API
- **Styling**: Custom CSS with modern design patterns

## Getting Started

### Prerequisites

- A modern web browser
- OpenWeatherMap API key (free tier available)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/weather-finder.git
cd weather-finder
```

2. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api):
   - Sign up for a free account
   - Navigate to API keys section
   - Copy your API key

3. Update the API key in `js/app.js`:
```javascript
const API_KEY = 'your_api_key_here';
```

4. Open `index.html` in your browser or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve
```

5. Navigate to `http://localhost:8000` in your browser

## Usage

1. Enter a valid US ZIP code in the search field
2. Press Enter or click the search button
3. View current weather conditions for that location

## Project Structure

```
weather-finder/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styling
├── js/
│   └── app.js          # Application logic
├── README.md           # Documentation
└── LICENSE             # MIT License
```

## API Reference

This project uses the OpenWeatherMap API:
- Endpoint: `https://api.openweathermap.org/data/2.5/weather`
- Parameters: `zip`, `appid`, `units`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons and design inspiration from modern weather applications
