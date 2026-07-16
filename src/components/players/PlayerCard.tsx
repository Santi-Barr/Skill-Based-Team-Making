import { Trash2 } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import type { Player, Position } from '../../types/player'
import { positionShort } from '../../types/player'
import Button from '../ui/Button'

// La posición puede faltar para poder usar la carta como vista previa en vivo.
export type PlayerCardData = Omit<Player, 'position'> & { position?: Position }

const GRADIENTS = [
  'from-emerald-400 to-cyan-400',
  'from-violet-500 to-fuchsia-400',
  'from-amber-400 to-orange-500',
  'from-sky-400 to-indigo-500',
  'from-rose-400 to-red-500',
  'from-lime-400 to-emerald-500',
]

// Determinista sobre la identidad: el mismo apodo conserva sus colores para siempre.
function gradientFor(seed: string): string {
  let hash = 0
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  return GRADIENTS[hash % GRADIENTS.length]
}

function initialsOf(text: string): string {
  const words = text.trim().split(/\s+/).slice(0, 2)
  return words.map((w) => [...w][0]?.toUpperCase() ?? '').join('') || '?'
}

interface PlayerCardProps {
  player: PlayerCardData
  index?: number
  onRemove?: (id: string) => void
}

export default function PlayerCard({ player, index = 0, onRemove }: PlayerCardProps) {
  const [confirming, setConfirming] = useState(false)
  const display = player.nickname?.trim() || player.name.trim() || 'Tu jugador'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4), ease: 'easeOut' }}
      className="group relative flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-pitch/40"
    >
      {confirming ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-sm">
            ¿Sacar a <strong>{display}</strong> del plantel?
          </p>
          <div className="flex gap-2">
            <Button variant="danger" size="sm" onClick={() => onRemove?.(player.id)}>
              Sí, sacar
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
              No
            </Button>
          </div>
        </div>
      ) : (
        <>
          {player.dorsal != null && (
            <span className="absolute top-1.5 left-3 text-2xl font-black text-ink/10 select-none">{player.dorsal}</span>
          )}
          {onRemove && (
            <button
              type="button"
              aria-label={`Sacar a ${display}`}
              onClick={() => setConfirming(true)}
              className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink-dim transition-all hover:text-red-300 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Trash2 size={13} />
            </button>
          )}
          <div
            className={`flex size-14 items-center justify-center rounded-full bg-linear-to-br ${gradientFor(display.toLowerCase())} text-lg font-black text-night`}
          >
            {initialsOf(display)}
          </div>
          <div className="text-center">
            <h3 className="leading-tight font-bold">{display}</h3>
            {player.nickname?.trim() && <p className="mt-0.5 text-xs text-ink-dim">{player.name}</p>}
          </div>
          <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-ink-dim">
            {positionShort(player.position)}
          </span>
        </>
      )}
    </motion.article>
  )
}
