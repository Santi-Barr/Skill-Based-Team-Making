export type Position = 'GK' | 'DEF' | 'MID' | 'FWD'

export interface Player {
  id: string
  name: string
  nickname?: string
  dorsal?: number
  position: Position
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
