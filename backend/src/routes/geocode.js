import { Router } from 'express'
import axios from 'axios'

const router = Router()
const GEOCODE_URL = 'https://maps.googleapis.com/maps/api/geocode/json'

router.get('/', async (req, res) => {
  try {
    const { address } = req.query
    if (!address) {
      return res.status(400).json({ error: 'address is required' })
    }

    const response = await axios.get(GEOCODE_URL, {
      params: { address, key: process.env.GOOGLE_PLACES_API_KEY },
    })

    const result = response.data.results?.[0]
    if (!result) {
      return res.status(404).json({ error: 'Address not found' })
    }

    return res.json({
      lat: result.geometry.location.lat,
      lng: result.geometry.location.lng,
      formattedAddress: result.formatted_address,
    })
  } catch (err) {
    console.error('Geocode failed:', err.response?.data ?? err.message)
    return res.status(502).json({ error: 'Failed to geocode address' })
  }
})

export default router
