import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MoodSelector } from './components/MoodSelector'
import { PlaceCard } from './components/PlaceCard'
import { PlaceDetail } from './components/PlaceDetail'
import { useGeolocation } from './hooks/useGeolocation'
import { fetchNearbyPlaces } from './lib/api'
import type { Mood, PlaceFilters, PlaceResult } from './types/place'

function App() {
  const [mood, setMood] = useState<Mood | null>(null)
  const [filters, setFilters] = useState<PlaceFilters>({
    radius: 2000,
    minRating: 0,
    priceLevel: null,
    openNow: false,
    sort: 'distance',
  })
  const [selectedPlace, setSelectedPlace] = useState<PlaceResult | null>(null)
  const { coords, status, detect } = useGeolocation()

  const handleSelectMood = (selected: Mood) => {
    setMood(selected)
    setSelectedPlace(null)
    if (!coords) detect()
  }

  const { data: places, isLoading, isError } = useQuery({
    queryKey: ['nearby', mood, coords, filters],
    queryFn: () =>
      fetchNearbyPlaces({
        lat: coords!.lat,
        lng: coords!.lng,
        mood: mood!,
        ...filters,
      }),
    enabled: !!mood && !!coords,
  })

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-100 px-6 py-6 text-center">
        <h1 className="text-2xl font-medium">What are you looking for?</h1>
        <div className="mt-4">
          <MoodSelector selected={mood} onSelect={handleSelectMood} />
        </div>
      </header>

      {status === 'locating' && (
        <p className="text-center text-gray-500 text-sm py-4">Finding your location...</p>
      )}
      {status === 'denied' && (
        <p className="text-center text-red-500 text-sm py-4">
          Location access denied.
        </p>
      )}
      {isLoading && (
        <p className="text-center text-gray-500 text-sm py-4">Loading places...</p>
      )}
      {isError && (
        <p className="text-center text-red-500 text-sm py-4">
          Couldn't load places. Try again.
        </p>
      )}

      {places && places.length > 0 && (
        <div className="flex h-[calc(100vh-140px)]">
          <div className="w-96 border-r border-gray-100 overflow-y-auto p-4 flex flex-col gap-3 flex-shrink-0">
            {places.map((place) => (
              <PlaceCard
                key={place.placeId}
                place={place}
                isSelected={selectedPlace?.placeId === place.placeId}
                onClick={() => setSelectedPlace(place)}
              />
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-8">
            {selectedPlace ? (
              <PlaceDetail place={selectedPlace} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                Click a place to see details
              </div>
            )}
          </div>
        </div>
      )}

      {places && places.length === 0 && (
        <p className="text-center text-gray-500 text-sm py-8">
          No places found. Try a different mood or widen your search.
        </p>
      )}
    </div>
  )
}

export default App