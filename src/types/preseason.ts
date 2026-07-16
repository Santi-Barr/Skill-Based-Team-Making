import type { PlayerStats } from './player'

export interface PreseasonVote {
  voterId: string
  targetId: string
  stats: PlayerStats
}

export interface Preseason {
  id: string
  status: 'in-progress' | 'revealed'
  /** Fuente de verdad del scouting: las stats de los jugadores se derivan de acá. */
  votes: PreseasonVote[]
  votersDone: string[]
  createdAt: string
  revealedAt?: string
}
