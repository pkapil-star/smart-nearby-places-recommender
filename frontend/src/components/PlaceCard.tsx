import { useState } from 'react'
import type { PlaceResult } from '../types/place'
import { getPhotoUrl } from '../lib/api'

function ratingColor(rating: number | null) {
  if (rating == null) return 'text-gray-400'
  if (rating >= 4.0) return 'text-green-600'
  if (rating >= 3.0) return 'text-amber-600'
  return 'text-red-600'
}

interface PlaceCardProps {
  place: PlaceResult
  isSelected: boolean
  onClick: () => void
}

export function PlaceCard({ place, isSelected, onClick }: PlaceCardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
  onClick={onClick}
  className={
    'border rounded-xl p-4 flex flex-col gap-1 cursor-pointer transition-colors ' +
    (isSelected
      ? 'border-gray-900 bg-gray-50'
      : 'border-gray-200 hover:border-gray-300')
  }
>
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900">{place.name}</h3>
          <span
            className={`text-xs font-medium ${place.isOpenNow ? 'text-green-600' : 'text-red-500'}`}
          >
            {place.isOpenNow ? 'Open' : 'Closed'}
          </span>
        </div>
        <p className="text-sm text-gray-500">{place.address}</p>
        <div className="flex items-center gap-3 text-sm mt-1">
          <span className={`font-medium ${ratingColor(place.rating)}`}>
            {place.rating ? `★ ${place.rating.toFixed(1)}` : 'No rating'}
          </span>
          <span className="text-gray-400">·</span>
          <span className="text-gray-600">{(place.distanceMeters / 1000).toFixed(1)} km</span>
          {place.priceLevel != null && (
            <>
              <span className="text-gray-400">·</span>
              <span className="text-gray-600">{'₹'.repeat(place.priceLevel || 1)}</span>
            </>
          )}
        </div>
      </div>

      {hovered && (
        <div className="absolute z-10 left-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-lg p-4 flex flex-col gap-2">
          {place.photoNames.length > 0 && (
            <div className="flex gap-2 overflow-x-auto">
              {place.photoNames.map((photoName) => (
                <img
                  key={photoName}
                  src={getPhotoUrl(photoName)}
                  alt={place.name}
                  className="h-28 w-28 object-cover rounded-lg flex-shrink-0"
                />
              ))}
            </div>
          )}
          {place.description && <p className="text-sm text-gray-700">{place.description}</p>}
          <p className="text-sm text-gray-500">{place.address}</p>
          {place.phoneNumber && (
            <a href={`tel:${place.phoneNumber}`} className="text-sm text-blue-600">
              {place.phoneNumber}
            </a>
          )}
        </div>
      )}
    </div>
  )
}