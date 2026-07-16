import type { PlayerStats, StatKey } from '../types/player'
import { STAT_KEYS } from '../types/player'
import type { PreseasonVote } from '../types/preseason'

export const SCOUTING_ALGORITHM_VERSION = 1

/** Promedio de los votos de LOS DEMÁS: la autovaloración nunca entra al cálculo. */
export function aggregateStats(votes: PreseasonVote[], targetId: string): PlayerStats | null {
  const fromOthers = votes.filter((v) => v.targetId === targetId && v.voterId !== targetId)
  if (fromOthers.length === 0) return null
  const result = {} as PlayerStats
  for (const key of STAT_KEYS) {
    result[key] = Math.round(fromOthers.reduce((sum, v) => sum + v.stats[key], 0) / fromOthers.length)
  }
  return result
}

/** La autovaloración se guarda aparte: es el chiste eterno del grupo. */
export function selfStats(votes: PreseasonVote[], playerId: string): PlayerStats | null {
  return votes.find((v) => v.voterId === playerId && v.targetId === playerId)?.stats ?? null
}

export function biggestGap(self: PlayerStats, group: PlayerStats): { key: StatKey; diff: number } {
  let best: { key: StatKey; diff: number } = { key: STAT_KEYS[0], diff: self[STAT_KEYS[0]] - group[STAT_KEYS[0]] }
  for (const key of STAT_KEYS) {
    const diff = self[key] - group[key]
    if (Math.abs(diff) > Math.abs(best.diff)) best = { key, diff }
  }
  return best
}
