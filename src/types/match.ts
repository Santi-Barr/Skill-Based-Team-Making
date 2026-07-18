export type TeamSide = 'A' | 'B'

export interface MatchParticipant {
  playerId: string
  team: TeamSide
  goals: number
  assists: number
}

export interface Match {
  id: string
  /** Fecha del partido (yyyy-mm-dd): se puede cargar al otro día. */
  playedAt: string
  score: { a: number; b: number }
  participants: MatchParticipant[]
  mvpId?: string
  createdAt: string
}

export type NewMatch = Omit<Match, 'id' | 'createdAt'>

export const TEAM_LABELS: Record<TeamSide, string> = { A: 'Equipo A', B: 'Equipo B' }

/** Equipos armados antes de jugar: el wizard de partido los ofrece como atajo. */
export interface Lineup {
  selected: string[]
  teams: Record<string, TeamSide>
  createdAt: string
}
