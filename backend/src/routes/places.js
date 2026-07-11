import { Router } from 'express'
import axios from 'axios'
import { getMoodConfig } from '../config/moodConfig.js'
import { cacheKey, getCached, setCached } from '../config/cache.js'

const router = Router()

const PLACES_BASE_URL = 'https://places.googleapis.com/v1/places:searchNearby'
const PLACES_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.location',
  'places.rating',
  'places.priceLevel',
  'places.currentOpeningHours.openNow',
  'places.photos',
  'places.nationalPhoneNumber',
  'places.editorialSummary',
].join(',')

router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, mood, radius, minRating, priceLevel, openNow, sort } = req.query

    if (!lat || !lng || !mood) {
      return res.status(400).json({ error: 'lat, lng, and mood are required' })
    }

    const config = getMoodConfig(mood)
    if (!config) {
      return res.status(400).json({ error: `Unknown mood: ${mood}` })
    }

    const effectiveRadius = Number(radius) || config.radiusDefault
    const key = cacheKey({ lat: Number(lat), lng: Number(lng), mood, radius: effectiveRadius })

    const cached = getCached(key)
    if (cached) {
      return res.json(applyClientFilters(cached, { minRating, priceLevel, openNow, sort }))
    }

    const response = await axios.post(
      PLACES_BASE_URL,
      {
        includedTypes: config.includedTypes,
        maxResultCount: 20,
        locationRestriction: {
          circle: {
            center: { latitude: Number(lat), longitude: Number(lng) },
            radius: effectiveRadius,
          },
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': process.env.GOOGLE_PLACES_API_KEY,
          'X-Goog-FieldMask': PLACES_FIELD_MASK,
        },
      }
    )

    const results = (response.data.places ?? []).map((place) => mapPlace(place, Number(lat), Number(lng)))

    setCached(key, results)
    return res.json(applyClientFilters(results, { minRating, priceLevel, openNow, sort }))
  } catch (err) {
    console.error('Nearby search failed:', err.response?.data ?? err.message)
    return res.status(502).json({ error: 'Failed to fetch nearby places' })
  }
})

router.get('/photo', async (req, res) => {
  try {
    const { name, maxWidthPx } = req.query
    if (!name) {
      return res.status(400).json({ error: 'name is required' })
    }

    const response = await axios.get(`https://places.googleapis.com/v1/${name}/media`, {
      params: {
        maxWidthPx: maxWidthPx || 400,
        key: process.env.GOOGLE_PLACES_API_KEY,
      },
      responseType: 'arraybuffer',
    })

    res.set('Content-Type', response.headers['content-type'])
    return res.send(response.data)
  } catch (err) {
    console.error('Photo fetch failed:', err.response?.status ?? err.message)
    return res.status(502).json({ error: 'Failed to fetch photo' })
  }
})

function mapPlace(place, lat, lng) {
  return {
    placeId: place.id,
    name: place.displayName?.text ?? 'Unknown',
    distanceMeters: haversineMeters(lat, lng, place.location?.latitude, place.location?.longitude),
    rating: place.rating ?? null,
    priceLevel: mapPriceLevel(place.priceLevel),
    isOpenNow: place.currentOpeningHours?.openNow ?? null,
    photoNames: (place.photos ?? []).slice(0, 3).map((p) => p.name),
    phoneNumber: place.nationalPhoneNumber ?? null,
    description: place.editorialSummary?.text ?? null,
    address: place.formattedAddress ?? '',
    lat: place.location?.latitude,
    lng: place.location?.longitude,
  }
}

function mapPriceLevel(level) {
  const map = {
    PRICE_LEVEL_FREE: 0,
    PRICE_LEVEL_INEXPENSIVE: 1,
    PRICE_LEVEL_MODERATE: 2,
    PRICE_LEVEL_EXPENSIVE: 3,
    PRICE_LEVEL_VERY_EXPENSIVE: 4,
  }
  return map[level] ?? null
}

function haversineMeters(lat1, lng1, lat2, lng2) {
  if (lat2 == null || lng2 == null) return 0
  const R = 6371000
  const toRad = (deg) => (deg * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)))
}

function applyClientFilters(results, { minRating, priceLevel, openNow, sort }) {
  let filtered = [...results]

  if (minRating) filtered = filtered.filter((p) => (p.rating ?? 0) >= Number(minRating))
  if (priceLevel) filtered = filtered.filter((p) => p.priceLevel === Number(priceLevel))
  if (openNow === 'true') filtered = filtered.filter((p) => p.isOpenNow === true)

  const sortKey = sort || 'distance'
  filtered.sort((a, b) => {
    if (sortKey === 'rating') return (b.rating ?? 0) - (a.rating ?? 0)
    if (sortKey === 'price') return (a.priceLevel ?? 0) - (b.priceLevel ?? 0)
    return a.distanceMeters - b.distanceMeters
  })

  return filtered
}

export default router
