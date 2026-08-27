import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')

  return {
    plugins: [react()],
    server: {
      port: 3000,
      host: true,
      proxy: {
        '/api/weather': {
          target: 'https://api.weatherapi.com',
          changeOrigin: true,
          rewrite: (path) => {
            const requestUrl = new URL(path, 'http://localhost')
            const latitude = requestUrl.searchParams.get('lat') || '23.2599'
            const longitude = requestUrl.searchParams.get('lon') || '77.4126'
            const query = new URLSearchParams({
              key: env.WEATHER_API_KEY || '',
              q: `${latitude},${longitude}`,
              aqi: 'no'
            })

            return `/v1/current.json?${query}`
          }
        }
      }
    }
  }
})
