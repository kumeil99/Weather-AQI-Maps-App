🌍 Ultimate Weather • AQI • Cab Routing App

A full-featured React application that combines Weather Forecasting, Air Quality Index (AQI), and a Map-based Cab Booking & Routing system using real-world APIs and map services.

This project is designed as a flagship portfolio application, showcasing real-world frontend engineering concepts such as map interactions, routing algorithms, API integration, state management, and user experience design.

🚀 Live Features Overview
✅ Phase 1: Weather Module

Search weather by city name

Displays:

Temperature

Weather conditions

Humidity & wind

Uses OpenWeather API

Clean UI with reusable components

✅ Phase 2: Air Quality Index (AQI)

Fetches real-time AQI data

Displays:

AQI value

Category (Good, Moderate, Poor, etc.)

AQI-aware map markers

Color-coded icons for clarity

✅ Phase 3: Cab Booking & Routing (Core Highlight)

This is the heart of the project.

🗺 Interactive Map (Leaflet)

User can:

Click to select Pickup point

Click to select Drop point

Pickup & Drop markers appear clearly

Map never reloads (true SPA behavior)

🛣 Real Road Routing (OSRM)

Uses OSRM (Open Source Routing Machine)

Draws actual road-based polyline

Calculates:

Distance (km)

Estimated travel time (minutes)

🚕 Cab Fare Estimation

Multiple ride types:

Standard

Premium

Shared

Fare calculation logic:

Base fare + per-km rate

Dynamic pricing per ride type

Live updates after route calculation

📦 Ride Booking & Storage

Book ride with one click

Ride history:

Stored in localStorage

Persists after page refresh

Shows:

Ride type

Distance

Fare

🧠 Core Learning Highlights

This project demonstrates strong understanding of:

React Hooks (useState, useEffect, useMemo)

Rules of Hooks (avoiding conditional hook calls)

Component separation & responsibility

API lifecycle handling

Debugging real-world React errors

State-driven UI rendering

Map event handling

External service integration

🧩 Tech Stack
Frontend

React (Vite)

Tailwind CSS

React-Leaflet

Leaflet

APIs & Services

OpenWeather API (Weather)

Open AQ / AQI API (Air Quality)

OSRM Public API (Routing)

OpenStreetMap Tiles

📁 Project Structure (Simplified)
src/
│
├── components/
│   ├── maps/
│   │   └── MapView.jsx
│   ├── CabSelector.jsx
│   ├── Navbar.jsx
│   ├── weather/
│   └── aqi/
│
├── pages/
│   └── Home.jsx
│
├── hooks/
│   ├── useWeather.js
│   └── useAQI.js
│
├── utils/
│   └── getCurrentLocation.js
│
└── data/
    └── airports.js (future expansion)

⚙️ Installation & Setup
1️⃣ Clone Repository
git clone https://github.com/your-username/weather-aqi-cab-app.git
cd weather-aqi-cab-app

2️⃣ Install Dependencies
npm install

3️⃣ Environment Variables

Create a .env file:

VITE_OPENWEATHER_API_KEY=your_api_key_here

4️⃣ Run Development Server
npm run dev

🧪 How Cab Booking Works (Algorithm)

User opens Cab Booking tab

User clicks map → Pickup is set

User clicks map again → Drop is set

OSRM API fetches:

Road geometry

Distance

Duration

Polyline is drawn on map

Fare is calculated dynamically

User selects ride type

Ride is booked & saved locally

🛠 Debugging Journey (Real Engineering)

This project involved solving real production-level bugs, including:

❌ Black screen due to conditional hooks

❌ Rendered more hooks than during previous render

❌ Leaflet map not resizing properly

❌ CSS overlap hiding UI components

❌ State resets breaking routing logic

All were resolved by:

Enforcing hook order

Centralizing route logic

Proper map lifecycle handling

Clean component boundaries

🧭 Future Enhancements (Optional)

Backend with Laravel (ride persistence)

User authentication

Airport quick routes

Ride sharing optimization

Price surge logic

Admin dashboard

Mobile-first UI improvements

🏁 Project Status

✅ COMPLETE — CORE VERSION
This project is production-grade for portfolio use and can be confidently showcased to:

Recruiters

Freelance clients

Startup founders

👤 Author

Kumail Ahmad
Frontend Developer (React • JavaScript • APIs)
Focused on building real-world, scalable applications