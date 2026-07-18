import { History, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router'
import { activeStreaks, playerRecord } from '../algorithms/records'
import { displayName, gradientFor, initialsOf } from '../components/players/identity'
import Button from '../components/ui/Button'
import { useMatches } from '../hooks/useMatches'
import { usePlayers } from '../hooks/usePlayers'

const MEDALS = ['🥇', '🥈', '🥉']
const ROW_GRID = 'grid grid-cols-[minmax(0,1fr)_2.2rem_3.6rem_2.2rem_2.2rem_2.2rem] items-center gap-2'

export default function HistoryPage() {
  const { players } = usePlayers()
  const { matches } = useMatches()
  const navigate = useNavigate()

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
            <History className="text-pitch" size={34} />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">La historia se escribe jugando</h1>
          <p className="mx-auto mt-2 max-w-md text-ink-dim">
            Cuando haya partidos cargados, acá van a vivir la tabla del grupo y las rachas que dan
            conversación.
          </p>
        </div>
        {players.length >= 2 ? (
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

  const streaks = activeStreaks(players, matches)
  const ranked = players
    .map((player) => ({ player, record: playerRecord(player.id, matches) }))
    .filter((r) => r.record.played > 0)
    .sort(
      (a, b) =>
        b.record.wins - a.record.wins || b.record.goals - a.record.goals || a.record.played - b.record.played,
    )

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="flex items-baseline gap-3">
        <h1 className="text-2xl font-black tracking-tight">Historial</h1>
        <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink-dim">
          {matches.length} {matches.length === 1 ? 'partido' : 'partidos'}
        </span>
      </div>

      {streaks.length > 0 && (
        <>
          <h2 className="mt-6 text-xs font-bold tracking-widest text-ink-dim uppercase">Rachas activas</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {streaks.map((s, i) => (
              <motion.div
                key={`${s.player.id}-${s.emoji}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
                  i === 0 ? 'border-gold/40 bg-gold/10' : 'border-line bg-surface'
                }`}
              >
                <span className="text-lg">{s.emoji}</span>
                <span className="text-sm">
                  <strong>{displayName(s.player)}</strong> · {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        </>
      )}

      <h2 className="mt-8 text-xs font-bold tracking-widest text-ink-dim uppercase">La tabla</h2>
      <div className="mt-2 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className={`${ROW_GRID} px-4 py-2 text-center text-[10px] font-bold tracking-widest text-ink-dim uppercase`}>
          <span className="text-left">Jugador</span>
          <span>PJ</span>
          <span>V-E-D</span>
          <span>⚽</span>
          <span>🅰️</span>
          <span>⭐</span>
        </div>
        {ranked.map(({ player, record }, i) => {
          const display = displayName(player)
          return (
            <button
              key={player.id}
              type="button"
              onClick={() => navigate(`/jugadores/${player.id}`)}
              className={`${ROW_GRID} w-full border-t border-line px-4 py-2.5 text-center text-sm transition-colors hover:bg-surface-2`}
            >
              <span className="flex min-w-0 items-center gap-2 text-left">
                <span className="w-6 shrink-0 text-xs font-bold text-ink-dim">{MEDALS[i] ?? `${i + 1}º`}</span>
                <span
                  className={`flex size-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-[10px] font-black text-night ${gradientFor(display.toLowerCase())}`}
                >
                  {initialsOf(display)}
                </span>
                <span className="truncate font-semibold">{display}</span>
              </span>
              <span className="tabular-nums">{record.played}</span>
              <span className="text-xs font-semibold tabular-nums">
                {record.wins}-{record.draws}-{record.losses}
              </span>
              <span className="tabular-nums">{record.goals}</span>
              <span className="tabular-nums">{record.assists}</span>
              <span className="tabular-nums">{record.mvps}</span>
            </button>
          )
        })}
      </div>
    </motion.section>
  )
}
