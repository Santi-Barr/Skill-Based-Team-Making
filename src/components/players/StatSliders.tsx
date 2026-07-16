import type { PlayerStats, StatKey } from '../../types/player'
import { STAT_KEYS, STAT_META } from '../../types/player'

interface StatSlidersProps {
  stats: PlayerStats
  onChange: (key: StatKey, value: number) => void
  idPrefix?: string
}

export default function StatSliders({ stats, onChange, idPrefix = 'stat' }: StatSlidersProps) {
  return (
    <div className="flex flex-col gap-3">
      {STAT_KEYS.map((key) => (
        <div key={key}>
          <div className="flex items-baseline justify-between text-sm">
            <label htmlFor={`${idPrefix}-${key}`} className="font-semibold text-ink-dim">
              {STAT_META[key].label}
            </label>
            <span className="font-bold">{stats[key]}</span>
          </div>
          <input
            id={`${idPrefix}-${key}`}
            type="range"
            min={1}
            max={99}
            value={stats[key]}
            onChange={(e) => onChange(key, Number(e.target.value))}
            className="mt-1 w-full accent-pitch"
          />
        </div>
      ))}
    </div>
  )
}
