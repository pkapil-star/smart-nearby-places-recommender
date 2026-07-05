import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MoodSelector } from './components/MoodSelector'
import { PlaceCard } from './components/PlaceCard'
import { useGeolocation } from './hooks/useGeolocation'
import { fetchNearbyPlaces } from './lib/api'
import type { Mood } from './types/place'

function App() {
  const [mood, setMood] = useState<Mood | null>(null)
  const { coords, status, detect } = useGeolocation()

  const handleSelectMood = (selected: Mood) => {
    setMood(selected)
    if (!coords) detect()
  }

  const { data: places, isLoading, isError } = useQuery({
    queryKey: ['nearby', mood, coords],
    queryFn: () =>
      fetchNearbyPlaces({
        lat: coords!.lat,
        lng: coords!.lng,
        mood: mood!,
        radius: 2000,
        minRating: 0,
        priceLevel: null,
        openNow: false,
        sort: 'distance',
      }),
    enabled: !!mood && !!coords,
  })

  return (
    <div className="min-h-screen bg-white text-gray-900 px-4 py-10">
      <div className="max-w-2xl mx-auto flex flex-col gap-8">
        <header className="text-center">
          <h1 className="text-2xl font-medium">What are you looking for?</h1>
        </header>

        <MoodSelector selected={mood} onSelect={handleSelectMood} />

        {status === 'locating' && (
          <p className="text-center text-gray-500 text-sm">Finding your location…</p>
        )}
        {status === 'denied' && (
          <p className="text-center text-red-500 text-sm">
            Location access denied — manual entry coming next.
          </p>
        )}
        {isLoading && <p className="text-center text-gray-500 text-sm">Loading places…</p>}
        {isError && <p className="text-center text-red-500 text-sm">Couldn't load places. Try again.</p>}

        <div className="flex flex-col gap-3">
          {places?.map((place) => (
            <PlaceCard key={place.placeId} place={place} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
