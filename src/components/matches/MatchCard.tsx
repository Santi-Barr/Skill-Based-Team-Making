import { Star, Trash2 } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import type { Match } from '../../types/match'
import type { Player } from '../../types/player'
import { formatMatchDate } from '../../utils/dates'
import { gradientFor, initialsOf } from '../players/identity'
import Button from '../ui/Button'

interface MatchCardProps {
  match: Match
  players: Player[]
  index?: number
  onClick?: () => void
  onRemove?: (id: string) => void
}

function AvatarStack({ ids, players, align }: { ids: string[]; players: Player[]; align: 'start' | 'end' }) {
  const shown = ids.slice(0, 5)
  const extra = ids.length - shown.length
  return (
    <div className={`flex -space-x-2 ${align === 'end' ? 'justify-end' : ''}`}>
      {shown.map((id) => {
        const player = players.find((p) => p.id === id)
        const display = player ? player.nickname?.trim() || player.name : '?'
        return (
          <span
            key={id}
            title={display}
            className={`flex size-8 items-center justify-center rounded-full border-2 border-surface bg-linear-to-br text-[10px] font-black text-night ${gradientFor(display.toLowerCase())}`}
          >
            {initialsOf(display)}
          </span>
        )
      })}
      {extra > 0 && (
        <span className="flex size-8 items-center justify-center rounded-full border-2 border-surface bg-surface-2 text-[10px] font-bold text-ink-dim">
          +{extra}
        </span>
      )}
    </div>
  )
}

export default function MatchCard({ match, players, index = 0, onClick, onRemove }: MatchCardProps) {
  const [confirming, setConfirming] = useState(false)
  const teamA = match.participants.filter((p) => p.team === 'A').map((p) => p.playerId)
  const teamB = match.participants.filter((p) => p.team === 'B').map((p) => p.playerId)
  const mvp = players.find((p) => p.id === match.mvpId)
  const { a, b } = match.score
  const [colorA, colorB] = a > b ? ['text-pitch', 'text-ink-dim'] : b > a ? ['text-ink-dim', 'text-royal'] : ['text-ink', 'text-ink']

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4), ease: 'easeOut' }}
      onClick={confirming ? undefined : onClick}
      className={`group relative rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-pitch/30 ${
        onClick && !confirming ? 'cursor-pointer' : ''
      }`}
    >
      {confirming ? (
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex min-h-20 flex-col items-center justify-center gap-3 text-center"
        >
          <p className="text-sm">¿Borrar este partido? Se pierde para siempre.</p>
          <div className="flex gap-2">
            <Button variant="danger" size="sm" onClick={() => onRemove?.(match.id)}>
              Sí, borrar
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
              No
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-ink-dim">{formatMatchDate(match.playedAt)}</span>
            {mvp && (
              <span className="mr-8 inline-flex items-center gap-1 font-semibold text-gold">
                <Star size={11} fill="currentColor" />
                {mvp.nickname?.trim() || mvp.name}
              </span>
            )}
          </div>

          {onRemove && (
            <button
              type="button"
              aria-label="Borrar partido"
              onClick={(e) => {
                e.stopPropagation()
                setConfirming(true)
              }}
              className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink-dim transition-all hover:text-red-300 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Trash2 size={13} />
            </button>
          )}

          <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <AvatarStack ids={teamA} players={players} align="end" />
            <div className="flex items-center gap-2 text-3xl font-black tabular-nums">
              <span className={colorA}>{a}</span>
              <span className="text-lg text-ink-dim">—</span>
              <span className={colorB}>{b}</span>
            </div>
            <AvatarStack ids={teamB} players={players} align="start" />
          </div>
        </>
      )}
    </motion.article>
  )
}
