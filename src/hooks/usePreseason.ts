import { useState } from 'react'
import * as preseasonRepository from '../services/preseasonRepository'
import type { Preseason, PreseasonVote } from '../types/preseason'

export function usePreseason() {
  const [preseason, setPreseason] = useState<Preseason | null>(() => preseasonRepository.getPreseason())

  const start = () => setPreseason(preseasonRepository.startPreseason())

  const commitRound = (voterId: string, votes: PreseasonVote[]) =>
    setPreseason(preseasonRepository.commitVoterRound(voterId, votes))

  const reveal = (): Preseason | null => {
    const updated = preseasonRepository.markRevealed()
    setPreseason(updated)
    return updated
  }

  return { preseason, start, commitRound, reveal }
}
