import type { Preseason, PreseasonVote } from '../types/preseason'
import { loadData, saveData } from './storage'

const KEY = 'preseason'
const VERSION = 1

export function getPreseason(): Preseason | null {
  return loadData<Preseason>(KEY, VERSION)
}

export function startPreseason(): Preseason {
  const preseason: Preseason = {
    id: crypto.randomUUID(),
    status: 'in-progress',
    votes: [],
    votersDone: [],
    createdAt: new Date().toISOString(),
  }
  saveData(KEY, VERSION, preseason)
  return preseason
}

/** Ronda atómica: los votos de un votante entran todos juntos al terminar su turno. */
export function commitVoterRound(voterId: string, votes: PreseasonVote[]): Preseason {
  const current = getPreseason() ?? startPreseason()
  const withoutVoter = current.votes.filter((v) => v.voterId !== voterId)
  const updated: Preseason = {
    ...current,
    votes: [...withoutVoter, ...votes],
    votersDone: current.votersDone.includes(voterId) ? current.votersDone : [...current.votersDone, voterId],
  }
  saveData(KEY, VERSION, updated)
  return updated
}

export function markRevealed(): Preseason | null {
  const current = getPreseason()
  if (!current) return null
  const updated: Preseason = { ...current, status: 'revealed', revealedAt: new Date().toISOString() }
  saveData(KEY, VERSION, updated)
  return updated
}
