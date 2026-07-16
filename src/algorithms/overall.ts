import type { PlayerStats, Position, StatKey } from '../types/player'
import { STAT_KEYS } from '../types/player'

export const OVERALL_ALGORITHM_VERSION = 1

// Pesos por posición: a un arquero no lo define el tiro, a un delantero no lo define la marca.
// Cada fila suma 1.
const WEIGHTS: Record<Position, Record<StatKey, number>> = {
  GK: { pace: 0.05, shooting: 0.05, passing: 0.15, dribbling: 0.05, defense: 0.4, physical: 0.3 },
  DEF: { pace: 0.1, shooting: 0.05, passing: 0.15, dribbling: 0.1, defense: 0.35, physical: 0.25 },
  MID: { pace: 0.15, shooting: 0.15, passing: 0.3, dribbling: 0.2, defense: 0.1, physical: 0.1 },
  FWD: { pace: 0.2, shooting: 0.35, passing: 0.1, dribbling: 0.2, defense: 0.05, physical: 0.1 },
}

export function calculateOverall(stats: PlayerStats, position: Position): number {
  const weights = WEIGHTS[position]
  return Math.round(STAT_KEYS.reduce((sum, key) => sum + stats[key] * weights[key], 0))
}

export type CardTier = 'bronze' | 'silver' | 'gold'

export function cardTier(overall: number): CardTier {
  if (overall >= 75) return 'gold'
  if (overall >= 65) return 'silver'
  return 'bronze'
}
