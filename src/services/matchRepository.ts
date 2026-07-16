import type { Match, NewMatch } from '../types/match'
import { loadData, saveData } from './storage'

const KEY = 'matches'
const VERSION = 1

/** Más recientes primero (por fecha de partido; empata por carga). */
export function listMatches(): Match[] {
  const matches = loadData<Match[]>(KEY, VERSION) ?? []
  return [...matches].sort((a, b) => b.playedAt.localeCompare(a.playedAt) || b.createdAt.localeCompare(a.createdAt))
}

export function addMatch(input: NewMatch): Match {
  const match: Match = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  saveData(KEY, VERSION, [...(loadData<Match[]>(KEY, VERSION) ?? []), match])
  return match
}

/** Corrige un partido mal cargado; la edición fina queda para el futuro. */
export function removeMatch(id: string): void {
  saveData(
    KEY,
    VERSION,
    (loadData<Match[]>(KEY, VERSION) ?? []).filter((m) => m.id !== id),
  )
}
