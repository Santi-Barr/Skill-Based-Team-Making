import type { NewPlayer, Player } from '../types/player'
import { loadData, saveData } from './storage'

const KEY = 'players'
const VERSION = 1

export function listPlayers(): Player[] {
  return loadData<Player[]>(KEY, VERSION) ?? []
}

export function addPlayer(input: NewPlayer): Player {
  const player: Player = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  saveData(KEY, VERSION, [...listPlayers(), player])
  return player
}

export function updatePlayer(id: string, patch: Partial<Omit<Player, 'id' | 'createdAt'>>): void {
  saveData(
    KEY,
    VERSION,
    listPlayers().map((p) => (p.id === id ? { ...p, ...patch } : p)),
  )
}

export function removePlayer(id: string): void {
  saveData(
    KEY,
    VERSION,
    listPlayers().filter((p) => p.id !== id),
  )
}
