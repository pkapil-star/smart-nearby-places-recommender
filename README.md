# Smart Nearby Places Recommender

## Structure
- `frontend/` — React + Vite + TypeScript + Tailwind
- `backend/` — Express proxy for Google Places API (New) + Geocoding API

## Setup

### 1. Google Cloud
- Enable: Places API (New), Geocoding API, Maps JavaScript API
- Create an API key, restrict it (IP restriction for this server-side key)

### 2. Backend
```
cd backend
cp .env.example .env   # fill in GOOGLE_PLACES_API_KEY
npm install
npm run dev             # http://localhost:5000
```

### 3. Frontend
```
cd frontend
npm install
npm run dev              # http://localhost:5173, proxies /api to :5000
```

## Status
- [x] Sprint 0 — scaffold, deps, mood config, cache
- [x] Sprint 1 — mood select, geolocation, nearby fetch, results list
- [ ] Sprint 2 — map view, filters, sort UI
- [ ] Sprint 3 — place detail, loading/error polish
- [ ] Sprint 4 — auth, favorites (V2)
