import { PartyPopper } from 'lucide-react'
import { motion } from 'motion/react'
import type { Player } from '../../types/player'
import PlayerCard from '../players/PlayerCard'
import Button from '../ui/Button'

interface RevealGridProps {
  players: Player[]
  onDone: () => void
}

export default function RevealGrid({ players, onDone }: RevealGridProps) {
  return (
    <section className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex flex-col items-center gap-2"
      >
        <PartyPopper className="text-gold" size={32} />
        <h1 className="text-3xl font-black tracking-tight">Las cartas del grupo</h1>
        <p className="text-sm text-ink-dim">Esto dijeron tus amigos. Que empiece la discusión.</p>
      </motion.div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {players.map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.4, type: 'spring', stiffness: 180, damping: 19 }}
            style={{ transformPerspective: 900 }}
          >
            <PlayerCard player={player} />
          </motion.div>
        ))}
      </div>

      <Button className="mt-8" onClick={onDone}>
        Ver el plantel
      </Button>
    </section>
  )
}
