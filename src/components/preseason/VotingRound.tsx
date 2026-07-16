import { motion } from 'motion/react'
import { useState } from 'react'
import type { Player, PlayerStats, StatKey } from '../../types/player'
import { NEUTRAL_STATS, positionShort } from '../../types/player'
import StatSliders from '../players/StatSliders'
import Button from '../ui/Button'

interface VotingRoundProps {
  voter: Player
  target: Player
  index: number
  total: number
  onSubmit: (stats: PlayerStats) => void
}

export default function VotingRound({ voter, target, index, total, onSubmit }: VotingRoundProps) {
  const [draft, setDraft] = useState<PlayerStats>({ ...NEUTRAL_STATS })
  const isSelf = voter.id === target.id
  const targetDisplay = target.nickname?.trim() || target.name

  const setStat = (key: StatKey, value: number) => setDraft((d) => ({ ...d, [key]: value }))

  return (
    <motion.section
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="mx-auto max-w-md"
    >
      <div className="flex items-center justify-between text-xs font-semibold text-ink-dim">
        <span>Vota: {voter.nickname?.trim() || voter.name}</span>
        <span>
          {index + 1}/{total}
        </span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className="h-full bg-linear-to-r from-royal to-volt"
          animate={{ width: `${((index + 1) / total) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs font-bold tracking-widest text-royal uppercase">{isSelf ? 'Primero, vos' : 'En secreto'}</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight">
          {isSelf ? 'Puntuate. Sé honesto 😏' : `¿Cómo juega ${targetDisplay}?`}
        </h1>
        <p className="mt-1 text-sm text-ink-dim">
          {targetDisplay} · {positionShort(target.position)}
        </p>
      </div>

      <div className="mt-6">
        <StatSliders stats={draft} onChange={setStat} idPrefix="vote" />
      </div>

      <Button className="mt-6 w-full" onClick={() => onSubmit(draft)}>
        {index + 1 === total ? 'Terminar mi ronda' : 'Siguiente'}
      </Button>
    </motion.section>
  )
}
