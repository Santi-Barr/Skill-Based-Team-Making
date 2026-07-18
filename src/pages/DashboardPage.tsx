import { ChevronRight, Plus, UserPlus } from 'lucide-react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router'
import { activeStreaks } from '../algorithms/records'
import MatchCard from '../components/matches/MatchCard'
import { displayName } from '../components/players/identity'
import Button from '../components/ui/Button'
import { useMatches } from '../hooks/useMatches'
import { usePlayers } from '../hooks/usePlayers'

const roadmap = [
  { step: 'Iteración 6', title: 'Equipos', detail: 'Balance automático y comparación visual.' },
  { step: 'Iteración 7', title: 'Backup', detail: 'Exportar e importar la historia del grupo.' },
  { step: 'Futuro', title: 'Temporadas', detail: 'Logros, Hall of Fame y cartas especiales.' },
]

function StatTile({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 text-center">
      <p className="text-3xl font-black tabular-nums">{value}</p>
      <p className="mt-0.5 text-xs font-semibold tracking-wide text-ink-dim uppercase">{label}</p>
    </div>
  )
}

export default function DashboardPage() {
  const { players } = usePlayers()
  const { matches } = useMatches()
  const navigate = useNavigate()

  if (players.length === 0 || matches.length === 0) {
    const hasSquad = players.length > 0
    return (
      <section className="flex flex-col items-center gap-10 pt-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex flex-col items-center gap-4"
        >
          <span className="rounded-full border border-pitch/30 bg-pitch/10 px-4 py-1.5 text-xs font-bold tracking-widest text-pitch uppercase">
            ⚽ {hasSquad ? 'Todo listo' : 'Pretemporada'}
          </span>
          <h1 className="max-w-xl text-4xl font-black tracking-tight sm:text-5xl">
            {hasSquad ? (
              <>
                Falta lo más importante:{' '}
                <span className="bg-linear-to-r from-pitch to-volt bg-clip-text text-transparent">jugar</span>
              </>
            ) : (
              <>
                La historia de tu grupo{' '}
                <span className="bg-linear-to-r from-pitch to-volt bg-clip-text text-transparent">
                  empieza acá
                </span>
              </>
            )}
          </h1>
          <p className="max-w-md text-ink-dim">
            {hasSquad
              ? 'El plantel está armado. Cuando termine el próximo partido, cargalo y mirá cómo reaccionan las cartas.'
              : 'Esto no es una app para organizar partidos: es la memoria deportiva del grupo, partido a partido, temporada a temporada.'}
          </p>
          <Button onClick={() => navigate(hasSquad ? '/partidos/nuevo' : '/jugadores')}>
            {hasSquad ? <Plus size={16} /> : <UserPlus size={16} />}
            {hasSquad ? 'Cargar el primer partido' : 'Armá el plantel'}
          </Button>
        </motion.div>

        <div className="grid w-full gap-3 sm:grid-cols-3">
          {roadmap.map((item, i) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 + i * 0.08, ease: 'easeOut' }}
              className="rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-pitch/40"
            >
              <p className="text-xs font-bold tracking-widest text-pitch uppercase">{item.step}</p>
              <h2 className="mt-1.5 font-bold">{item.title}</h2>
              <p className="mt-1 text-sm text-ink-dim">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </section>
    )
  }

  const totalGoals = matches.reduce((sum, m) => sum + m.score.a + m.score.b, 0)
  const streaks = activeStreaks(players, matches)
  const hot = streaks[0]
  const lastMatch = matches[0]

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="grid grid-cols-3 gap-3">
        <StatTile value={matches.length} label="partidos" />
        <StatTile value={totalGoals} label="goles" />
        <StatTile value={players.length} label="jugadores" />
      </div>

      {hot && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 flex items-center gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4"
        >
          <span className="text-3xl">{hot.emoji}</span>
          <div className="min-w-0">
            <p className="truncate font-bold">{displayName(hot.player)} está en llamas</p>
            <p className="text-sm text-ink-dim">{hot.label}</p>
          </div>
        </motion.div>
      )}

      {streaks.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {streaks.slice(1, 4).map((s) => (
            <span
              key={`${s.player.id}-${s.emoji}`}
              className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold"
            >
              {s.emoji} {displayName(s.player)} · {s.label}
            </span>
          ))}
        </div>
      )}

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-xs font-bold tracking-widest text-ink-dim uppercase">Último partido</h2>
        <button
          type="button"
          onClick={() => navigate('/historial')}
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-ink-dim transition-colors hover:text-ink"
        >
          Ver historial
          <ChevronRight size={13} />
        </button>
      </div>
      <div className="mt-2">
        <MatchCard
          match={lastMatch}
          players={players}
          onClick={() => navigate(`/partidos/${lastMatch.id}/reveal`)}
        />
      </div>

      <div className="mt-8 flex justify-center">
        <Button onClick={() => navigate('/partidos/nuevo')}>
          <Plus size={16} />
          Cargar partido
        </Button>
      </div>
    </motion.section>
  )
}
