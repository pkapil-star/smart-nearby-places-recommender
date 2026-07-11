import type { PlaceResult } from '../types/place'
import { getPhotoUrl } from '../lib/api'

interface PlaceDetailProps {
  place: PlaceResult
}

export function PlaceDetail({ place }: PlaceDetailProps) {
  const ratingClass =
    place.rating && place.rating >= 4.0
      ? 'text-green-600'
      : place.rating && place.rating >= 3.0
        ? 'text-amber-600'
        : 'text-red-600'

  const statusClass = place.isOpenNow ? 'text-green-600' : 'text-red-500'
  const statusText = place.isOpenNow ? 'Open now' : 'Closed'
  const priceText = place.priceLevel != null ? '\u20B9'.repeat(place.priceLevel || 1) : null
  const distanceText = (place.distanceMeters / 1000).toFixed(1) + ' km away'
  const mapsUrl = 'https://www.google.com/maps/place/?q=place_id:' + place.placeId

  return (
    <div className="flex flex-col gap-4">
      {place.photoNames.length > 0 && (
        <div className="flex gap-2 overflow-x-auto">
          {place.photoNames.map((photoName) => (
            <img
              key={photoName}
              src={getPhotoUrl(photoName, 600)}
              alt={place.name}
              className="h-48 w-auto object-cover rounded-lg flex-shrink-0"
            />
          ))}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-gray-900">{place.name}</h2>
        <div className="flex items-center gap-3 text-sm">
          <span className={'font-medium ' + ratingClass}>
            {place.rating ? '\u2605 ' + place.rating.toFixed(1) : 'No rating'}
          </span>
          <span className="text-gray-400">&middot;</span>
          <span className={'text-xs font-medium ' + statusClass}>{statusText}</span>
          {priceText && (
            <span>
              <span className="text-gray-400">&middot;</span>
              <span className="text-gray-600 ml-3">{priceText}</span>
            </span>
          )}
          <span className="text-gray-400">&middot;</span>
          <span className="text-gray-600">{distanceText}</span>
        </div>
      </div>

      {place.description && (
        <p className="text-sm text-gray-700 leading-relaxed">{place.description}</p>
      )}

      <div className="flex flex-col gap-1 text-sm">
        <div className="flex items-start gap-2">
          <span className="text-gray-600">{place.address}</span>
        </div>
        {place.phoneNumber && (
          <div className="flex items-center gap-2">
            <a href={'tel:' + place.phoneNumber} className="text-blue-600 hover:underline">
              {place.phoneNumber}
            </a>
          </div>
        )}
      </div>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center justify-center px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
      >
        Get Directions
      </a>
    </div>
  )
}
