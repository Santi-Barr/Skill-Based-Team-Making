import { useState } from 'react'
import * as matchRepository from '../services/matchRepository'
import type { Match, NewMatch } from '../types/match'

export function useMatches() {
  const [matches, setMatches] = useState<Match[]>(() => matchRepository.listMatches())

  const addMatch = (input: NewMatch): Match => {
    const match = matchRepository.addMatch(input)
    setMatches(matchRepository.listMatches())
    return match
  }

  const removeMatch = (id: string) => {
    matchRepository.removeMatch(id)
    setMatches(matchRepository.listMatches())
  }

  return { matches, addMatch, removeMatch }
}
