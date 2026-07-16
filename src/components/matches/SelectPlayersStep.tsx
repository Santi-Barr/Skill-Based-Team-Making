import { Check } from 'lucide-react'
import type { Player } from '../../types/player'
import PlayerChip from '../players/PlayerChip'

interface SelectPlayersStepProps {
  players: Player[]
  selected: string[]
  onToggle: (id: string) => void
}

export default function SelectPlayersStep({ players, selected, onToggle }: SelectPlayersStepProps) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {players.map((player) => {
          const isSelected = selected.includes(player.id)
          return (
            <PlayerChip
              key={player.id}
              player={player}
              onClick={() => onToggle(player.id)}
              className={isSelected ? 'border-pitch/60 bg-pitch/10' : 'border-line bg-surface text-ink-dim hover:text-ink'}
              trailing={isSelected ? <Check size={14} className="shrink-0 text-pitch" /> : undefined}
            />
          )
        })}
      </div>
      <p className="mt-4 text-center text-xs font-semibold text-ink-dim">
        {selected.length === 0 ? 'Tocá a los que estuvieron hoy' : `${selected.length} jugaron`}
      </p>
    </div>
  )
}
