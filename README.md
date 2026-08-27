# Smart Weather Monitoring for Farmers

A React + Vite prototype for farm-focused weather monitoring, sensor dashboards, rule-based advisories, and demo climate-risk analytics.

## 🚜 Project Overview

This project delivers a farmer-friendly dashboard for:
- real-time weather monitoring
- ESP32 sensor data visualization
- rule-based agricultural advisories
- simulated climate-risk and seasonal outlooks

Live, simulated, fallback, and static demo data are labeled in the interface so they are not mistaken for verified measurements.

## 🌐 Live Demo

https://smart-weather-monitoring-system-pearl.vercel.app/

## ✨ Key Features

- **Weather Dashboard**
  - temperature, humidity, wind, UV index, and precipitation insights
  - hourly and weekly charts
- **Smart Farming Advisories**
  - rule-based recommendations for irrigation checks, pest control, harvesting, planting, and protection
  - Hindi / English advisory support
- **Sensors Monitoring**
  - ESP32 DHT11 environmental sensor integration with simulation fallback
  - explicit sensor-source and connection labels
- **Climate Risk Analytics**
  - demo long-term seasonal risk trends
  - drought, flood, heatwave, pest outbreak, wind damage, and crop yield risk views

## 🧱 Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Recharts
- Framer Motion
- Lucide React

## 📁 Project Structure

- `src/App.tsx` — main router and layout
- `src/components/` — reusable UI components
- `src/pages/` — app screens like LandingPage, Dashboard, Advisories, ClimateRisk, Sensors
- `src/services/` — weather, sensor, and prediction service logic
- `src/data/` — mock data and weather data helpers
- `src/lib/` — utility helpers

## 🚀 Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `WEATHER_API_KEY` in `.env.local`. This credential is consumed only by the Vite development proxy and must not use a `VITE_` prefix.

## Deploy on Vercel

Add `WEATHER_API_KEY` as a Vercel environment variable. The browser calls the same-origin `/api/weather` serverless function, so the provider credential is not included in the frontend bundle.

## Data Sources

- Current weather: WeatherAPI.com through the same-origin server proxy.
- ESP32 readings: direct local-network connection when enabled.
- Sensor fallback: generated simulation, visibly labeled.
- Dashboard outlooks and climate-risk analytics: heuristic/static demo data, visibly labeled.
