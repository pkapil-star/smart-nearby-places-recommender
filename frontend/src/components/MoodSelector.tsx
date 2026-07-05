import type { Mood } from '../types/place'

const MOODS: { key: Mood; label: string }[] = [
  { key: 'work', label: 'Work' },
  { key: 'date', label: 'Date' },
  { key: 'quick_bite', label: 'Quick bite' },
  { key: 'budget', label: 'Budget' },
]

interface MoodSelectorProps {
  selected: Mood | null
  onSelect: (mood: Mood) => void
}

export function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {MOODS.map((mood) => (
        <button
          key={mood.key}
          onClick={() => onSelect(mood.key)}
          className={`px-5 py-3 rounded-full text-sm font-medium border transition-colors ${
            selected === mood.key
              ? 'bg-gray-900 text-white border-gray-900'
              : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
          }`}
        >
          {mood.label}
        </button>
      ))}
    </div>
  )
}
