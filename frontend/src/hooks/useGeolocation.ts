import { useCallback, useState } from 'react'

export interface Coordinates {
  lat: number
  lng: number
}

type LocationStatus = 'idle' | 'locating' | 'success' | 'denied' | 'error'

export function useGeolocation() {
  const [coords, setCoords] = useState<Coordinates | null>(null)
  const [status, setStatus] = useState<LocationStatus>('idle')

  const detect = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('error')
      return
    }
    setStatus('locating')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setStatus('success')
      },
      (err) => {
        setStatus(err.code === err.PERMISSION_DENIED ? 'denied' : 'error')
      },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }, [])

  const setManual = useCallback((manualCoords: Coordinates) => {
    setCoords(manualCoords)
    setStatus('success')
  }, [])

  return { coords, status, detect, setManual }
}
