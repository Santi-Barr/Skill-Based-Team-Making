import { ArrowLeft, Pencil } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { evolveStats } from '../algorithms/evolution'
import { calculateOverall } from '../algorithms/overall'
import { playerRecord } from '../algorithms/records'
import { biggestGap, selfStats } from '../algorithms/scouting'
import PlayerCard from '../components/players/PlayerCard'
import StatRadar from '../components/players/StatRadar'
import StatSliders from '../components/players/StatSliders'
import Button from '../components/ui/Button'
import { useMatches } from '../hooks/useMatches'
import { usePlayers } from '../hooks/usePlayers'
import { usePreseason } from '../hooks/usePreseason'
import type { PlayerStats } from '../types/player'
import { NEUTRAL_STATS, STAT_KEYS, STAT_META } from '../types/player'

export default function PlayerDetailPage() {
  const { id } = useParams()
  const { players, updatePlayer } = usePlayers()
  const { matches } = useMatches()
  const { preseason } = usePreseason()
  const [draft, setDraft] = useState<PlayerStats | null>(null)

  const player = players.find((p) => p.id === id)
  if (!player) return <Navigate to="/jugadores" replace />

  const editing = draft !== null
  // La carta vigente es derivada: base del scouting + efectos de los partidos (D1).
  const current = player.stats ? evolveStats(player.stats, player, matches) : undefined
  const record = playerRecord(player.id, matches)
  const stats = editing ? draft : current

  const baseOverall = player.stats ? calculateOverall(player.stats, player.position) : undefined
  const currentOverall = current ? calculateOverall(current, player.position) : undefined

  const startEditing = () => setDraft(player.stats ? { ...player.stats } : { ...NEUTRAL_STATS })
  const save = () => {
    if (!draft) return
    updatePlayer(player.id, { stats: draft })
    setDraft(null)
  }

  const self = preseason?.status === 'revealed' && player.stats ? selfStats(preseason.votes, player.id) : null
  const ego =
    self && player.stats
      ? {
          selfOverall: calculateOverall(self, player.position),
          groupOverall: calculateOverall(player.stats, player.position),
          gap: biggestGap(self, player.stats),
        }
      : null

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <Link
        to="/jugadores"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-dim transition-colors hover:text-ink"
      >
        <ArrowLeft size={15} />
        Plantel
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-[280px_1fr]">
        <div className="mx-auto w-full max-w-72 self-start">
          <PlayerCard player={{ ...player, stats }} featured />
          {editing && (
            <p className="mt-3 text-center text-xs text-ink-dim">
              Estás editando la <strong>base del scouting</strong>: los efectos de los partidos se suman
              encima.
            </p>
          )}
          {!editing && record.played > 0 && (
            <div className="mt-4 flex flex-wrap justify-center gap-1.5 text-xs font-bold">
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1">PJ {record.played}</span>
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1">
                {record.wins}-{record.draws}-{record.losses}
              </span>
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1">⚽ {record.goals}</span>
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1">🅰️ {record.assists}</span>
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1">⭐ {record.mvps}</span>
            </div>
          )}
        </div>

        <div>
          {stats ? (
            <>
              <StatRadar stats={stats} />

              <div className="mt-4">
                {editing ? (
                  <StatSliders
                    stats={stats}
                    onChange={(key, value) => setDraft((d) => (d ? { ...d, [key]: value } : d))}
                  />
                ) : (
                  <div className="flex flex-col gap-3">
                    {STAT_KEYS.map((key) => (
                      <div key={key}>
                        <div className="flex items-baseline justify-between text-sm">
                          <span className="font-semibold text-ink-dim">{STAT_META[key].label}</span>
                          <span className="font-bold">{stats[key]}</span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                          <motion.div
                            className="h-full rounded-full bg-linear-to-r from-pitch to-volt"
                            initial={{ width: 0 }}
                            animate={{ width: `${stats[key]}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {!editing && baseOverall != null && currentOverall != null && baseOverall !== currentOverall && (
                <p className="mt-4 text-xs font-semibold text-ink-dim">
                  Base del scouting: {baseOverall} · Con partidos:{' '}
                  <span className={currentOverall > baseOverall ? 'text-pitch' : 'text-red-300'}>
                    {currentOverall}
                  </span>
                </p>
              )}

              <div className="mt-6 flex gap-2">
                {editing ? (
                  <>
                    <Button onClick={save}>Guardar</Button>
                    <Button variant="ghost" onClick={() => setDraft(null)}>
                      Cancelar
                    </Button>
                  </>
                ) : (
                  <Button variant="ghost" onClick={startEditing}>
                    <Pencil size={14} />
                    Editar base
                  </Button>
                )}
              </div>

              {ego && !editing && (
                <div className="mt-6 rounded-2xl border border-royal/30 bg-royal/10 p-4">
                  <p className="text-xs font-bold tracking-widest text-royal uppercase">Autopercepción</p>
                  <p className="mt-1.5 text-sm">
                    Se puso <strong>{ego.selfOverall}</strong> — el grupo dijo <strong>{ego.groupOverall}</strong>.
                  </p>
                  <p className="mt-0.5 text-sm text-ink-dim">
                    {ego.gap.diff > 3
                      ? `Mayor optimismo: ${STAT_META[ego.gap.key].label} (+${ego.gap.diff})`
                      : ego.gap.diff < -3
                        ? `Se subestimó en ${STAT_META[ego.gap.key].label} (${ego.gap.diff})`
                        : 'Autopercepción calibrada 👌'}
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-line p-8 text-center">
              <h2 className="text-xl font-black tracking-tight">Carta sin scoutear</h2>
              <p className="max-w-sm text-sm text-ink-dim">
                Las stats de {player.nickname?.trim() || player.name} todavía no se revelaron. La idea es que
                las defina la votación del grupo en la pretemporada — o cargalas vos ahora.
              </p>
              <Button onClick={startEditing}>
                <Pencil size={14} />
                Scoutear ahora
              </Button>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  )
}
