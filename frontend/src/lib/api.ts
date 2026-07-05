import axios from 'axios'
import type { NearbySearchParams, PlaceResult } from '../types/place'

export const api = axios.create({
  baseURL: '/api',
})

export async function fetchNearbyPlaces(params: NearbySearchParams): Promise<PlaceResult[]> {
  const { data } = await api.get<PlaceResult[]>('/places/nearby', { params })
  return data
}
