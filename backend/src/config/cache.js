// Simple in-memory TTL cache. Swap for Redis in production —
// same get/set interface, so callers don't need to change.
const store = new Map()

export function cacheKey({ lat, lng, mood, radius }) {
  const roundedLat = Math.round(lat * 1000) / 1000
  const roundedLng = Math.round(lng * 1000) / 1000
  return `${roundedLat},${roundedLng}:${mood}:${radius}`
}

export function getCached(key) {
  const entry = store.get(key)
  if (!entry) return null
  if (Date.now() > entry.expiresAt) {
    store.delete(key)
    return null
  }
  return entry.value
}

export function setCached(key, value, ttlMs = 10 * 60 * 1000) {
  store.set(key, { value, expiresAt: Date.now() + ttlMs })
}
