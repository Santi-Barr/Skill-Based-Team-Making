import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts'
import type { PlayerStats } from '../../types/player'
import { STAT_KEYS, STAT_META } from '../../types/player'

interface StatRadarProps {
  stats: PlayerStats
}

export default function StatRadar({ stats }: StatRadarProps) {
  const data = STAT_KEYS.map((key) => ({ stat: STAT_META[key].short, value: stats[key] }))

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
        <PolarGrid stroke="#24304f" />
        <PolarAngleAxis dataKey="stat" tick={{ fill: '#8a94ad', fontSize: 11, fontWeight: 600 }} />
        {/* Dominio fijo 0-99: la silueta de dos jugadores tiene que ser comparable. */}
        <PolarRadiusAxis domain={[0, 99]} tick={false} axisLine={false} />
        <Radar dataKey="value" stroke="#34d399" strokeWidth={2} fill="#34d399" fillOpacity={0.22} animationDuration={600} />
      </RadarChart>
    </ResponsiveContainer>
  )
}
