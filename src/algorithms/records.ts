import type { Match } from '../types/match'
import type { Player } from '../types/player'
import { chronological } from './evolution'

export const RECORDS_ALGORITHM_VERSION = 1

export interface PlayerRecord {
  played: number
  wins: number
  draws: number
  losses: number
  goals: number
  assists: number
  mvps: number
}

export function playerRecord(playerId: string, matches: Match[]): PlayerRecord {
  const record: PlayerRecord = { played: 0, wins: 0, draws: 0, losses: 0, goals: 0, assists: 0, mvps: 0 }
  for (const match of matches) {
    const participant = match.participants.find((p) => p.playerId === playerId)
    if (!participant) continue
    record.played++
    const own = participant.team === 'A' ? match.score.a : match.score.b
    const rival = participant.team === 'A' ? match.score.b : match.score.a
    if (own > rival) record.wins++
    else if (own < rival) record.losses++
    else record.draws++
    record.goals += participant.goals
    record.assists += participant.assists
    if (match.mvpId === playerId) record.mvps++
  }
  return record
}

export interface PlayerStreaks {
  wins: number
  unbeaten: number
  scoring: number
  mvp: number
}

/** Rachas vigentes: se cuentan desde el partido más reciente hacia atrás. */
export function currentStreaks(playerId: string, matches: Match[]): PlayerStreaks {
  const mine = chronological(matches)
    .filter((m) => m.participants.some((p) => p.playerId === playerId))
    .reverse()

  const streaks: PlayerStreaks = { wins: 0, unbeaten: 0, scoring: 0, mvp: 0 }
  const active = { wins: true, unbeaten: true, scoring: true, mvp: true }

  for (const match of mine) {
    const participant = match.participants.find((p) => p.playerId === playerId)!
    const own = participant.team === 'A' ? match.score.a : match.score.b
    const rival = participant.team === 'A' ? match.score.b : match.score.a

    if (active.wins && own > rival) streaks.wins++
    else active.wins = false
    if (active.unbeaten && own >= rival) streaks.unbeaten++
    else active.unbeaten = false
    if (active.scoring && participant.goals > 0) streaks.scoring++
    else active.scoring = false
    if (active.mvp && match.mvpId === playerId) streaks.mvp++
    else active.mvp = false

    if (!active.wins && !active.unbeaten && !active.scoring && !active.mvp) break
  }
  return streaks
}

export interface ActiveStreak {
  player: Player
  emoji: string
  label: string
  priority: number
}

/** Las rachas que dan conversación, ordenadas por jerarquía. */
export function activeStreaks(players: Player[], matches: Match[]): ActiveStreak[] {
  const result: ActiveStreak[] = []
  for (const player of players) {
    const s = currentStreaks(player.id, matches)
    if (s.mvp >= 2) result.push({ player, emoji: '⭐', label: `${s.mvp} MVP al hilo`, priority: s.mvp * 4 })
    if (s.wins >= 2)
      result.push({ player, emoji: '🔥', label: `${s.wins} victorias seguidas`, priority: s.wins * 3 })
    if (s.scoring >= 2)
      result.push({ player, emoji: '⚽', label: `${s.scoring} partidos marcando`, priority: s.scoring * 2 })
    if (s.unbeaten >= 3 && s.unbeaten > s.wins)
      result.push({ player, emoji: '🛡️', label: `${s.unbeaten} sin perder`, priority: s.unbeaten * 2 })
  }
  return result.sort((a, b) => b.priority - a.priority)
}
