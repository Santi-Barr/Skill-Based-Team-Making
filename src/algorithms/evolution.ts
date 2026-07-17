import type { Match } from '../types/match'
import type { Player, PlayerStats, StatKey } from '../types/player'
import { STAT_KEYS } from '../types/player'

export const EVOLUTION_ALGORITHM_VERSION = 1

// Reglas v1 — todas acá para que la discusión del grupo tenga dónde apuntar.
const PER_MATCH_STAT_CLAMP = 4
const MAX_COUNTED_GOALS = 3
const MAX_COUNTED_ASSISTS = 3

export type StatDeltas = Record<StatKey, number>

function zeroDeltas(): StatDeltas {
  return { pace: 0, shooting: 0, passing: 0, dribbling: 0, defense: 0, physical: 0 }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** Deltas que UN partido le genera a UN jugador. Null si no participó. */
export function matchDeltas(match: Match, player: Player): StatDeltas | null {
  const participant = match.participants.find((p) => p.playerId === player.id)
  if (!participant) return null

  const deltas = zeroDeltas()
  const own = participant.team === 'A' ? match.score.a : match.score.b
  const rival = participant.team === 'A' ? match.score.b : match.score.a

  if (own > rival) {
    deltas.pace += 1
    deltas.physical += 1
  } else if (own < rival) {
    deltas.pace -= 1
    deltas.physical -= 1
  }

  const goals = Math.min(participant.goals, MAX_COUNTED_GOALS)
  deltas.shooting += goals * 2
  deltas.dribbling += goals

  const assists = Math.min(participant.assists, MAX_COUNTED_ASSISTS)
  deltas.passing += assists * 2

  if (match.mvpId === player.id) {
    for (const key of STAT_KEYS) deltas[key] += 1
  }

  if (rival === 0 && (player.position === 'GK' || player.position === 'DEF')) {
    deltas.defense += 2
  }

  for (const key of STAT_KEYS) deltas[key] = clamp(deltas[key], -PER_MATCH_STAT_CLAMP, PER_MATCH_STAT_CLAMP)
  return deltas
}

/** Orden cronológico estable: los deltas se aplican partido a partido. */
export function chronological(matches: Match[]): Match[] {
  return [...matches].sort(
    (a, b) => a.playedAt.localeCompare(b.playedAt) || a.createdAt.localeCompare(b.createdAt),
  )
}

/**
 * La carta actual, derivada (D1): base del scouting + deltas de todos los
 * partidos. Nunca se persiste — se calcula siempre desde los eventos.
 */
export function evolveStats(base: PlayerStats, player: Player, matches: Match[]): PlayerStats {
  const result = { ...base }
  for (const match of chronological(matches)) {
    const deltas = matchDeltas(match, player)
    if (!deltas) continue
    for (const key of STAT_KEYS) result[key] = clamp(result[key] + deltas[key], 1, 99)
  }
  return result
}
