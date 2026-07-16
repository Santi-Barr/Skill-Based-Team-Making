import { ArrowLeft, Pencil } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import PlayerCard from '../components/players/PlayerCard'
import StatRadar from '../components/players/StatRadar'
import Button from '../components/ui/Button'
import { usePlayers } from '../hooks/usePlayers'
import type { PlayerStats, StatKey } from '../types/player'
import { STAT_KEYS, STAT_META } from '../types/player'

const DEFAULT_STATS: PlayerStats = {
  pace: 60,
  shooting: 60,
  passing: 60,
  dribbling: 60,
  defense: 60,
  physical: 60,
}

export default function PlayerDetailPage() {
  const { id } = useParams()
  const { players, updatePlayer } = usePlayers()
  const [draft, setDraft] = useState<PlayerStats | null>(null)

  const player = players.find((p) => p.id === id)
  if (!player) return <Navigate to="/jugadores" replace />

  const editing = draft !== null
  const stats = draft ?? player.stats

  const startEditing = () => setDraft(player.stats ? { ...player.stats } : { ...DEFAULT_STATS })
  const setStat = (key: StatKey, value: number) => setDraft((d) => (d ? { ...d, [key]: value } : d))
  const save = () => {
    if (!draft) return
    updatePlayer(player.id, { stats: draft })
    setDraft(null)
  }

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
        </div>

        <div>
          {stats ? (
            <>
              <StatRadar stats={stats} />

              <div className="mt-4 flex flex-col gap-3">
                {STAT_KEYS.map((key) => (
                  <div key={key}>
                    <div className="flex items-baseline justify-between text-sm">
                      <label htmlFor={`stat-${key}`} className="font-semibold text-ink-dim">
                        {STAT_META[key].label}
                      </label>
                      <span className="font-bold">{stats[key]}</span>
                    </div>
                    {editing ? (
                      <input
                        id={`stat-${key}`}
                        type="range"
                        min={1}
                        max={99}
                        value={stats[key]}
                        onChange={(e) => setStat(key, Number(e.target.value))}
                        className="mt-1 w-full accent-pitch"
                      />
                    ) : (
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                        <motion.div
                          className="h-full rounded-full bg-linear-to-r from-pitch to-volt"
                          initial={{ width: 0 }}
                          animate={{ width: `${stats[key]}%` }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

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
                    Editar stats
                  </Button>
                )}
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-line p-8 text-center">
              <h2 className="text-xl font-black tracking-tight">Carta sin scoutear</h2>
              <p className="max-w-sm text-sm text-ink-dim">
                Las stats de {player.nickname?.trim() || player.name} todavía no se revelaron. La idea es que las
                defina la votación del grupo en la pretemporada — o cargalas vos ahora.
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
