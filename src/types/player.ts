export type Position = 'GK' | 'DEF' | 'MID' | 'FWD'

export const STAT_KEYS = ['pace', 'shooting', 'passing', 'dribbling', 'defense', 'physical'] as const
export type StatKey = (typeof STAT_KEYS)[number]
export type PlayerStats = Record<StatKey, number>

export const STAT_META: Record<StatKey, { label: string; short: string }> = {
  pace: { label: 'Ritmo', short: 'RIT' },
  shooting: { label: 'Tiro', short: 'TIR' },
  passing: { label: 'Pase', short: 'PAS' },
  dribbling: { label: 'Regate', short: 'REG' },
  defense: { label: 'Defensa', short: 'DEF' },
  physical: { label: 'Físico', short: 'FIS' },
}

export const NEUTRAL_STATS: PlayerStats = {
  pace: 60,
  shooting: 60,
  passing: 60,
  dribbling: 60,
  defense: 60,
  physical: 60,
}

export interface Player {
  id: string
  name: string
  nickname?: string
  dorsal?: number
  position: Position
  /** Ausente = carta sin scoutear: se revela en la pretemporada o la carga el admin. */
  stats?: PlayerStats
  createdAt: string
}

export type NewPlayer = Omit<Player, 'id' | 'createdAt'>

export const POSITIONS: { value: Position; label: string; short: string }[] = [
  { value: 'GK', label: 'Arquero', short: 'ARQ' },
  { value: 'DEF', label: 'Defensor', short: 'DEF' },
  { value: 'MID', label: 'Mediocampista', short: 'MED' },
  { value: 'FWD', label: 'Delantero', short: 'DEL' },
]

export function positionShort(position?: Position): string {
  return POSITIONS.find((p) => p.value === position)?.short ?? '—'
}
