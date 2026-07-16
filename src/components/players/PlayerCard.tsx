import { Trash2 } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import type { CardTier } from '../../algorithms/overall'
import { calculateOverall, cardTier } from '../../algorithms/overall'
import type { Player, Position } from '../../types/player'
import { positionShort, STAT_KEYS, STAT_META } from '../../types/player'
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

const TIER_STYLES: Record<CardTier | 'mystery', { frame: string; overall: string }> = {
  gold: {
    frame: 'border-gold/40 shadow-[0_0_28px_-14px] shadow-gold/40 hover:border-gold/70',
    overall: 'text-gold',
  },
  silver: { frame: 'border-slate-300/30 hover:border-slate-300/60', overall: 'text-slate-200' },
  bronze: { frame: 'border-amber-700/50 hover:border-amber-600/80', overall: 'text-amber-500' },
  mystery: { frame: 'border-line hover:border-pitch/40', overall: 'text-ink-dim' },
}

interface PlayerCardProps {
  player: PlayerCardData
  index?: number
  featured?: boolean
  onClick?: () => void
  onRemove?: (id: string) => void
}

export default function PlayerCard({ player, index = 0, featured = false, onClick, onRemove }: PlayerCardProps) {
  const [confirming, setConfirming] = useState(false)
  const display = player.nickname?.trim() || player.name.trim() || 'Tu jugador'

  const stats = player.stats
  const overall = stats && player.position ? calculateOverall(stats, player.position) : undefined
  const tier = TIER_STYLES[overall != null ? cardTier(overall) : 'mystery']

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4), ease: 'easeOut' }}
      onClick={confirming ? undefined : onClick}
      className={`group relative flex flex-col items-center justify-center rounded-2xl border bg-surface transition-all ${tier.frame} ${
        featured ? 'min-h-80 gap-4 p-6' : 'min-h-44 gap-2.5 p-4'
      } ${onClick && !confirming ? 'cursor-pointer' : ''}`}
    >
      {confirming ? (
        <div onClick={(e) => e.stopPropagation()} className="flex flex-col items-center gap-3 text-center">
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
          <div className={`absolute flex flex-col items-center ${featured ? 'top-5 left-5' : 'top-3 left-3'}`}>
            <span className={`leading-none font-black ${tier.overall} ${featured ? 'text-5xl' : 'text-2xl'}`}>
              {overall ?? '??'}
            </span>
            <span className={`mt-0.5 font-bold tracking-widest text-ink-dim ${featured ? 'text-xs' : 'text-[10px]'}`}>
              {positionShort(player.position)}
            </span>
          </div>

          {player.dorsal != null && (
            <span
              className={`absolute right-3 bottom-2 leading-none font-black text-ink/10 select-none ${featured ? 'text-4xl' : 'text-xl'}`}
            >
              {player.dorsal}
            </span>
          )}

          {onRemove && (
            <button
              type="button"
              aria-label={`Sacar a ${display}`}
              onClick={(e) => {
                e.stopPropagation()
                setConfirming(true)
              }}
              className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink-dim transition-all hover:text-red-300 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Trash2 size={13} />
            </button>
          )}

          <div
            className={`flex items-center justify-center rounded-full bg-linear-to-br font-black text-night ${gradientFor(display.toLowerCase())} ${
              featured ? 'size-24 text-3xl' : 'size-14 text-lg'
            }`}
          >
            {initialsOf(display)}
          </div>

          <div className="text-center">
            <h3 className={`leading-tight font-bold ${featured ? 'text-2xl' : ''}`}>{display}</h3>
            {player.nickname?.trim() && (
              <p className={`mt-0.5 text-ink-dim ${featured ? 'text-sm' : 'text-xs'}`}>{player.name}</p>
            )}
          </div>

          {stats ? (
            <div className={`grid w-full grid-cols-3 gap-y-1 ${featured ? 'gap-x-3 px-4' : 'gap-x-2'}`}>
              {STAT_KEYS.map((key) => (
                <div key={key} className="flex items-baseline justify-center gap-1">
                  <span className={`font-semibold text-ink-dim ${featured ? 'text-[11px]' : 'text-[9px]'}`}>
                    {STAT_META[key].short}
                  </span>
                  <span className={`font-bold ${featured ? 'text-sm' : 'text-[11px]'}`}>{stats[key]}</span>
                </div>
              ))}
            </div>
          ) : (
            <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-ink-dim">
              SIN SCOUTEAR
            </span>
          )}
        </>
      )}
    </motion.article>
  )
}
