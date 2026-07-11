export type Mood = 'work' | 'date' | 'quick_bite' | 'budget'

export interface PlaceResult {
  placeId: string
  name: string
  distanceMeters: number
  rating: number | null
  priceLevel: number | null
  isOpenNow: boolean | null
  photoNames: string[]
  phoneNumber: string | null
  description: string | null
  address: string
  lat: number
  lng: number
}

export interface PlaceFilters {
  radius: number
  minRating: number
  priceLevel: number | null
  openNow: boolean
  sort: 'distance' | 'rating' | 'price'
}

export interface NearbySearchParams extends PlaceFilters {
  lat: number
  lng: number
  mood: Mood
}
