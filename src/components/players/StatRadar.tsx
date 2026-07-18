import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts'
import type { PlayerStats } from '../../types/player'
import { STAT_KEYS, STAT_META } from '../../types/player'

interface StatRadarProps {
  stats: PlayerStats
  label?: string
  /** Segunda serie (violeta) para comparar dos siluetas. */
  compare?: { stats: PlayerStats; label: string }
}

export default function StatRadar({ stats, label, compare }: StatRadarProps) {
  const data = STAT_KEYS.map((key) => ({
    stat: STAT_META[key].short,
    value: stats[key],
    compareValue: compare?.stats[key],
  }))

  return (
    <div>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
          <PolarGrid stroke="#24304f" />
          <PolarAngleAxis dataKey="stat" tick={{ fill: '#8a94ad', fontSize: 11, fontWeight: 600 }} />
          {/* Dominio fijo 0-99: la silueta de dos jugadores tiene que ser comparable. */}
          <PolarRadiusAxis domain={[0, 99]} tick={false} axisLine={false} />
          <Radar
            dataKey="value"
            stroke="#34d399"
            strokeWidth={2}
            fill="#34d399"
            fillOpacity={compare ? 0.16 : 0.22}
            animationDuration={600}
          />
          {compare && (
            <Radar
              dataKey="compareValue"
              stroke="#8b5cf6"
              strokeWidth={2}
              fill="#8b5cf6"
              fillOpacity={0.16}
              animationDuration={600}
            />
          )}
        </RadarChart>
      </ResponsiveContainer>
      {compare && (
        <div className="flex justify-center gap-4 text-xs font-semibold text-ink-dim">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-pitch" />
            {label ?? 'Equipo A'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-royal" />
            {compare.label}
          </span>
        </div>
      )}
    </div>
  )
}
