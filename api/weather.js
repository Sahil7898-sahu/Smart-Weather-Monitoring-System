const BHOPAL = { lat: 23.2599, lon: 77.4126 }

function parseCoordinate(value, min, max) {
  const coordinate = Number(value)
  return Number.isFinite(coordinate) && coordinate >= min && coordinate <= max
    ? coordinate
    : null
}

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    return response.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.WEATHER_API_KEY
  if (!apiKey) {
    return response.status(503).json({ error: 'Weather service is not configured' })
  }

  const lat = parseCoordinate(request.query.lat ?? BHOPAL.lat, -90, 90)
  const lon = parseCoordinate(request.query.lon ?? BHOPAL.lon, -180, 180)

  if (lat === null || lon === null) {
    return response.status(400).json({ error: 'Valid latitude and longitude are required' })
  }

  const upstreamUrl = new URL('https://api.weatherapi.com/v1/current.json')
  upstreamUrl.search = new URLSearchParams({
    key: apiKey,
    q: `${lat},${lon}`,
    aqi: 'no'
  }).toString()

  try {
    const upstreamResponse = await fetch(upstreamUrl)
    const payload = await upstreamResponse.json()

    if (!upstreamResponse.ok) {
      return response.status(upstreamResponse.status).json({
        error: payload?.error?.message || 'Weather provider request failed'
      })
    }

    response.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=60')
    return response.status(200).json(payload)
  } catch {
    return response.status(502).json({ error: 'Weather provider is unavailable' })
  }
}
