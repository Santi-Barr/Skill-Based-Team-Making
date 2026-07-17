import { motion } from 'motion/react'
import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { chronological, evolveStats, matchDeltas } from '../algorithms/evolution'
import { calculateOverall } from '../algorithms/overall'
import RevealPlayerCard from '../components/matches/RevealPlayerCard'
import PlayerCard from '../components/players/PlayerCard'
import Button from '../components/ui/Button'
import { useMatches } from '../hooks/useMatches'
import { usePlayers } from '../hooks/usePlayers'
import { formatMatchDate } from '../utils/dates'

export default function MatchRevealPage() {
  const { id } = useParams()
  const { matches } = useMatches()
  const { players } = usePlayers()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)

  const match = matches.find((m) => m.id === id)
  if (!match) return <Navigate to="/partidos" replace />

  const ordered = chronological(matches)
  const matchIndex = ordered.findIndex((m) => m.id === match.id)
  const matchesBefore = ordered.slice(0, matchIndex)

  // Solo los que tienen carta scouteada pueden moverse; el MVP cierra el show.
  const revealable = players
    .filter((p) => p.stats && match.participants.some((mp) => mp.playerId === p.id))
    .sort((a, b) => (a.id === match.mvpId ? 1 : 0) - (b.id === match.mvpId ? 1 : 0))

  if (revealable.length === 0) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-6 pt-16 text-center"
      >
        <h1 className="text-2xl font-black tracking-tight">Partido guardado</h1>
        <p className="max-w-md text-sm text-ink-dim">
          Ninguno de los que jugaron tiene carta scouteada todavía, así que no hay nada para revelar. Corré
          la pretemporada y el próximo partido va a tener su show.
        </p>
        <Button onClick={() => navigate('/partidos')}>Ver partidos</Button>
      </motion.section>
    )
  }

  const finished = index >= revealable.length
  const current = finished ? null : revealable[index]

  return (
    <section className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between text-xs font-semibold text-ink-dim">
        <span>
          {formatMatchDate(match.playedAt)} · {match.score.a} — {match.score.b}
        </span>
        {!finished && (
          <button type="button" onClick={() => setIndex(revealable.length)} className="transition-colors hover:text-ink">
            Saltar →
          </button>
        )}
      </div>

      {!finished && current ? (
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="mt-8 flex flex-col items-center gap-6"
        >
          <RevealPlayerCard
            player={current}
            before={evolveStats(current.stats!, current, matchesBefore)}
            after={evolveStats(current.stats!, current, [...matchesBefore, match])}
            deltas={matchDeltas(match, current)!}
            isMvp={match.mvpId === current.id}
          />
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-ink-dim">
              {index + 1}/{revealable.length}
            </span>
            <Button onClick={() => setIndex(index + 1)}>
              {index + 1 === revealable.length ? 'Ver resumen' : 'Siguiente'}
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="mt-8 text-center"
        >
          <h1 className="text-2xl font-black tracking-tight">Así quedaron las cartas</h1>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {revealable.map((player, i) => {
              const before = evolveStats(player.stats!, player, matchesBefore)
              const after = evolveStats(player.stats!, player, [...matchesBefore, match])
              const delta = calculateOverall(after, player.position) - calculateOverall(before, player.position)
              return (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="relative"
                >
                  <PlayerCard player={{ ...player, stats: after }} />
                  {delta !== 0 && (
                    <span
                      className={`absolute -top-2 -right-2 rounded-full border px-2 py-0.5 text-xs font-black ${
                        delta > 0 ? 'border-pitch/60 bg-night text-pitch' : 'border-red-400/60 bg-night text-red-300'
                      }`}
                    >
                      {delta > 0 ? `+${delta}` : delta}
                    </span>
                  )}
                </motion.div>
              )
            })}
          </div>
          <Button className="mt-8" onClick={() => navigate('/partidos')}>
            Listo
          </Button>
        </motion.div>
      )}
    </section>
  )
}
