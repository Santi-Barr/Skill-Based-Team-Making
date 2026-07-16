import { motion } from 'motion/react'
import type { TeamSide } from '../../types/match'
import { TEAM_LABELS } from '../../types/match'
import type { Player } from '../../types/player'
import PlayerChip from '../players/PlayerChip'

interface TeamsStepProps {
  players: Player[]
  teams: Record<string, TeamSide>
  onToggle: (id: string) => void
}

const SIDE_STYLES: Record<TeamSide, { header: string; chip: string }> = {
  A: { header: 'text-pitch', chip: 'border-pitch/50 bg-pitch/10' },
  B: { header: 'text-royal', chip: 'border-royal/50 bg-royal/10' },
}

export default function TeamsStep({ players, teams, onToggle }: TeamsStepProps) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {(['A', 'B'] as const).map((side) => {
          const sidePlayers = players.filter((p) => teams[p.id] === side)
          return (
            <div key={side}>
              <p className={`text-xs font-bold tracking-widest uppercase ${SIDE_STYLES[side].header}`}>
                {TEAM_LABELS[side]} · {sidePlayers.length}
              </p>
              <div className="mt-2 flex flex-col gap-2">
                {sidePlayers.map((player) => (
                  <motion.div key={player.id} layoutId={player.id}>
                    <PlayerChip player={player} onClick={() => onToggle(player.id)} className={SIDE_STYLES[side].chip} />
                  </motion.div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <p className="mt-4 text-center text-xs text-ink-dim">Tocá un jugador para cambiarlo de equipo.</p>
    </div>
  )
}
