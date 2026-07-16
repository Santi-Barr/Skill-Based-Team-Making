import { useState } from 'react'
import * as playerRepository from '../services/playerRepository'
import type { NewPlayer, Player } from '../types/player'

export function usePlayers() {
  const [players, setPlayers] = useState<Player[]>(() => playerRepository.listPlayers())

  const addPlayer = (input: NewPlayer) => {
    playerRepository.addPlayer(input)
    setPlayers(playerRepository.listPlayers())
  }

  const updatePlayer = (id: string, patch: Partial<Omit<Player, 'id' | 'createdAt'>>) => {
    playerRepository.updatePlayer(id, patch)
    setPlayers(playerRepository.listPlayers())
  }

  const removePlayer = (id: string) => {
    playerRepository.removePlayer(id)
    setPlayers(playerRepository.listPlayers())
  }

  return { players, addPlayer, updatePlayer, removePlayer }
}
