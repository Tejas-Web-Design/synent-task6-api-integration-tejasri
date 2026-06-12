# 🌦️ WeatherSphere Pro

A modern and responsive weather dashboard that provides real-time weather information, hourly forecasts, 5-day forecasts, air quality data, weather insights, and location-based weather updates using the OpenWeather API.

---

## 📌 Project Overview

WeatherSphere Pro is a feature-rich weather application built using **HTML, CSS, and JavaScript**. It fetches live weather data from the OpenWeather API and presents it through a clean, user-friendly dashboard.

This project was developed as part of an **API Integration Assignment**, demonstrating the use of public APIs, asynchronous JavaScript, dynamic UI updates, local storage, and responsive web design.

<img width="1900" height="911" alt="Screenshot 2026-06-12 130258" src="https://github.com/user-attachments/assets/d6716eee-748e-4594-9bd5-14a37e3263f2" />
<img width="1907" height="913" alt="Screenshot 2026-06-12 130337" src="https://github.com/user-attachments/assets/3c27b86f-6e60-4aea-a94d-3360f51a01b8" />

---

## 🚀 Features

### 🌍 Search Weather by City
- Search weather information using any city name
- Displays:
  - City Name
  - Temperature (°C & °F)
  - Weather Condition
  - Feels Like Temperature
  - Humidity
  - Wind Speed
  - Pressure
  - Visibility

### 📍 Current Location Weather
- Uses Geolocation API
- Fetches weather for the user's current location

### ⏰ Hourly Forecast
- Displays upcoming hourly weather forecasts
- Shows:
  - Time
  - Temperature
  - Weather Condition
  - Weather Icons

### 📅 5-Day Forecast
- Future weather predictions
- Daily temperature and weather condition

### 🌅 Sunrise & Sunset
- Displays sunrise and sunset timings

### 🌫 Air Quality Index (AQI)
- Real-time air quality information
- Color-coded AQI status:
  - Good
  - Fair
  - Moderate
  - Poor
  - Very Poor

### 💡 Weather Insights
- Provides weather summaries based on forecast data

### 🌱 Lifestyle Recommendations
- Weather-based activity suggestions

### 🕒 Recent Searches
- Stores recently searched cities using Local Storage

### 🌙 Dark / ☀️ Light Theme
- Theme toggle support
- User preference saved in Local Storage

### 📱 Responsive Design
- Mobile Friendly
- Tablet Friendly
- Desktop Friendly

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- OpenWeather API
- Local Storage API
- Geolocation API

---

## 📂 Project Structure

```text
weather-sphere-pro/
│
├── index.html
│
├── css/
│   ├── main.css
│   ├── themes.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   ├── config.js
│   ├── api.js
│   ├── app.js
│   ├── ui.js
│   ├── theme.js
│   ├── storage.js
│   ├── weatherEffects.js
│   └── lifestyle.js
│
├── assets/
│   └── logo.png
│
└── README.md
```

## Live Preview

https://wheather-api-integration.netlify.app/

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Tejas-Web-Design/synent-task6-api-integration-tejasri
```

### 2. Navigate to Project Folder

```bash
cd weather-sphere-pro
```

### 3. Create an OpenWeather API Key

Visit:

https://openweathermap.org/api

Create a free account and generate your API key.

### 4. Configure API Key

Open:

```javascript
js/config.js
```

Replace:

```javascript
const CONFIG = {
    API_KEY: "YOUR_API_KEY",
    BASE_URL: "https://api.openweathermap.org/data/2.5",
    UNITS: "metric"
};
```

with your actual API key.

### 5. Run the Project

Use:
- VS Code Live Server
- Localhost
- Any static web server

---


## 🔮 Future Enhancements

- 7-Day Forecast
- 15-Day Forecast
- UV Index Tracking
- Weather Alerts
- Pollen Count
- Travel Suitability Score
- Animated Weather Backgrounds
- Weather Charts & Graphs
- Advanced AQI Analytics

---

## 👨‍💻 Author

### Tejasri Konidena

##Web Developer -----------------------@Synent Technologies Intern



---

## 📜 License

This project is developed for educational, internship, and portfolio purposes.

Feel free to use and modify it for learning and practice.
