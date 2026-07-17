import { Plus, Swords } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useNavigate } from 'react-router'
import MatchCard from '../components/matches/MatchCard'
import Button from '../components/ui/Button'
import { useMatches } from '../hooks/useMatches'
import { usePlayers } from '../hooks/usePlayers'

export default function MatchesPage() {
  const { matches, removeMatch } = useMatches()
  const { players } = usePlayers()
  const navigate = useNavigate()
  const canLoad = players.length >= 2

  if (matches.length === 0) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6 pt-10 text-center"
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-pitch/20 blur-2xl" />
          <div className="relative flex size-20 items-center justify-center rounded-3xl border border-line bg-surface">
            <Swords className="text-pitch" size={34} />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">Acá se cuenta la historia</h1>
          <p className="mx-auto mt-2 max-w-md text-ink-dim">
            Cada partido que carguen queda para siempre: resultado, goles, asistencias y MVP. Menos de 90
            segundos por partido.
          </p>
        </div>
        {canLoad ? (
          <Button onClick={() => navigate('/partidos/nuevo')}>
            <Plus size={16} />
            Cargar el primer partido
          </Button>
        ) : (
          <Button onClick={() => navigate('/jugadores')}>Primero armá el plantel</Button>
        )}
      </motion.section>
    )
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-black tracking-tight">Partidos</h1>
          <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink-dim">
            {matches.length} {matches.length === 1 ? 'jugado' : 'jugados'}
          </span>
        </div>
        <Button onClick={() => navigate('/partidos/nuevo')}>
          <Plus size={16} />
          Cargar partido
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <AnimatePresence mode="popLayout">
          {matches.map((match, i) => (
            <MatchCard
              key={match.id}
              match={match}
              players={players}
              index={i}
              onClick={() => navigate(`/partidos/${match.id}/reveal`)}
              onRemove={removeMatch}
            />
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
