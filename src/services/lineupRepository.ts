import type { Lineup } from '../types/match'
import { loadData, removeData, saveData } from './storage'

const KEY = 'lineup'
const VERSION = 1

export function getLineup(): Lineup | null {
  return loadData<Lineup>(KEY, VERSION)
}

export function saveLineup(lineup: Lineup): void {
  saveData(KEY, VERSION, lineup)
}

/** Se consume al guardar un partido: los equipos armados son de un solo uso. */
export function clearLineup(): void {
  removeData(KEY)
}
