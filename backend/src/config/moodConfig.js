// Mood -> Places API (New) query mapping.
// Kept as data, not if/else branches, so new moods are one object away.
export const moodConfig = {
  work: {
    includedTypes: ['cafe'],
    keywords: ['wifi', 'quiet'],
    priceLevelRange: null,
    radiusDefault: 2000,
    minRatingDefault: 0,
    sortDefault: 'rating',
  },
  date: {
    includedTypes: ['restaurant'],
    keywords: [],
    priceLevelRange: [2, 3],
    radiusDefault: 3000,
    minRatingDefault: 4.0,
    sortDefault: 'rating',
  },
  quick_bite: {
    includedTypes: ['restaurant', 'cafe'],
    keywords: [],
    priceLevelRange: null,
    radiusDefault: 1000,
    minRatingDefault: 0,
    openNowDefault: true,
    sortDefault: 'distance',
  },
  budget: {
    includedTypes: ['restaurant', 'cafe'],
    keywords: [],
    priceLevelRange: [1, 1],
    radiusDefault: 2000,
    minRatingDefault: 0,
    sortDefault: 'distance',
  },
}

export function getMoodConfig(mood) {
  return moodConfig[mood] ?? null
}
