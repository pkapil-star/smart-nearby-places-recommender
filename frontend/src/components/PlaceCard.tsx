import type { PlaceResult } from '../types/place'

function ratingColor(rating: number | null) {
  if (rating == null) return 'text-gray-400'
  if (rating >= 4.0) return 'text-green-600'
  if (rating >= 3.0) return 'text-amber-600'
  return 'text-red-600'
}

export function PlaceCard({ place }: { place: PlaceResult }) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 flex flex-col gap-1 hover:border-gray-300 transition-colors">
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
  )
}
