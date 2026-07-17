import { Crown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { calculateOverall } from '../../algorithms/overall'
import type { StatDeltas } from '../../algorithms/evolution'
import type { Player, PlayerStats } from '../../types/player'
import { STAT_KEYS, STAT_META } from '../../types/player'
import PlayerCard from '../players/PlayerCard'

interface RevealPlayerCardProps {
  player: Player
  before: PlayerStats
  after: PlayerStats
  deltas: StatDeltas
  isMvp: boolean
}

export default function RevealPlayerCard({ player, before, after, deltas, isMvp }: RevealPlayerCardProps) {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 1100)
    return () => clearTimeout(timer)
  }, [])

  const overallDelta = calculateOverall(after, player.position) - calculateOverall(before, player.position)
  const changedStats = STAT_KEYS.filter((key) => deltas[key] !== 0)

  return (
    <div className="flex flex-col items-center gap-4">
      {isMvp && (
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-gold"
        >
          <Crown size={16} fill="currentColor" />
          El MVP del partido
        </motion.p>
      )}

      <div className="relative w-64">
        <motion.div
          animate={
            revealed
              ? {
                  boxShadow:
                    overallDelta > 0
                      ? '0 0 60px -12px rgb(52 211 153 / 0.55)'
                      : overallDelta < 0
                        ? '0 0 60px -12px rgb(248 113 113 / 0.45)'
                        : '0 0 40px -14px rgb(139 92 246 / 0.35)',
                }
              : {}
          }
          transition={{ duration: 0.5 }}
          className="rounded-2xl"
        >
          <PlayerCard player={{ ...player, stats: revealed ? after : before }} featured />
        </motion.div>

        <AnimatePresence>
          {revealed && overallDelta !== 0 && (
            <motion.span
              key="overall-delta"
              initial={{ opacity: 0, scale: 0.4, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className={`absolute -top-3 -right-3 rounded-full border px-2.5 py-1 text-sm font-black ${
                overallDelta > 0
                  ? 'border-pitch/60 bg-night text-pitch'
                  : 'border-red-400/60 bg-night text-red-300'
              }`}
            >
              {overallDelta > 0 ? `+${overallDelta}` : overallDelta}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="flex min-h-7 flex-wrap items-center justify-center gap-1.5">
        <AnimatePresence>
          {revealed &&
            changedStats.map((key, i) => (
              <motion.span
                key={key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${
                  deltas[key] > 0 ? 'border-pitch/40 bg-pitch/10 text-pitch' : 'border-red-400/40 bg-red-400/10 text-red-300'
                }`}
              >
                {STAT_META[key].short} {deltas[key] > 0 ? `+${deltas[key]}` : deltas[key]}
              </motion.span>
            ))}
          {revealed && changedStats.length === 0 && (
            <motion.span
              key="no-changes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-ink-dim"
            >
              Partido tranquilo: la carta no se movió.
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
