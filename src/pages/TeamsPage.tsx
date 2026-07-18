import { ArrowLeft, Scale, Shuffle } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import type { TeamSplit } from '../algorithms/balance'
import { balanceTeams } from '../algorithms/balance'
import { evolveStats } from '../algorithms/evolution'
import { calculateOverall } from '../algorithms/overall'
import SelectPlayersStep from '../components/matches/SelectPlayersStep'
import PlayerChip from '../components/players/PlayerChip'
import StatRadar from '../components/players/StatRadar'
import Button from '../components/ui/Button'
import { useMatches } from '../hooks/useMatches'
import { usePlayers } from '../hooks/usePlayers'
import { saveLineup } from '../services/lineupRepository'
import type { TeamSide } from '../types/match'
import { TEAM_LABELS } from '../types/match'
import type { Player, PlayerStats } from '../types/player'
import { STAT_KEYS } from '../types/player'

const FALLBACK_OVERALL = 60

const SIDE_STYLES: Record<TeamSide, { header: string; chip: string; bar: string }> = {
  A: { header: 'text-pitch', chip: 'border-pitch/50 bg-pitch/10', bar: 'bg-pitch' },
  B: { header: 'text-royal', chip: 'border-royal/50 bg-royal/10', bar: 'bg-royal' },
}

export default function TeamsPage() {
  const { players } = usePlayers()
  const { matches } = useMatches()
  const navigate = useNavigate()
  const [phase, setPhase] = useState<'select' | 'result'>('select')
  const [selected, setSelected] = useState<string[]>([])
  const [options, setOptions] = useState<TeamSplit[]>([])
  const [optionIndex, setOptionIndex] = useState(0)
  const [teams, setTeams] = useState<Record<string, TeamSide>>({})
  const [saved, setSaved] = useState(false)

  const byId = (id: string) => players.find((p) => p.id === id)!
  const currentOverall = (p: Player): number | null =>
    p.stats ? calculateOverall(evolveStats(p.stats, p, matches), p.position) : null

  if (players.length < 2) {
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
            <Scale className="text-pitch" size={34} />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">Equipos parejos, partidos picantes</h1>
          <p className="mx-auto mt-2 max-w-md text-ink-dim">
            Cuando el plantel esté armado, acá la app propone los equipos más parejos y vos los retocás.
          </p>
        </div>
        <Button onClick={() => navigate('/jugadores')}>Primero armá el plantel</Button>
      </motion.section>
    )
  }

  const applySplit = (split: TeamSplit) => {
    const next: Record<string, TeamSide> = {}
    for (const id of split.a) next[id] = 'A'
    for (const id of split.b) next[id] = 'B'
    setTeams(next)
  }

  const buildTeams = () => {
    const input = selected.map((id) => {
      const p = byId(id)
      return { id, overall: currentOverall(p) ?? FALLBACK_OVERALL, isGoalkeeper: p.position === 'GK' }
    })
    const opts = balanceTeams(input)
    if (opts.length === 0) return
    setOptions(opts)
    setOptionIndex(0)
    applySplit(opts[0])
    setSaved(false)
    setPhase('result')
  }

  const shuffle = () => {
    const next = (optionIndex + 1) % options.length
    setOptionIndex(next)
    applySplit(options[next])
    setSaved(false)
  }

  const swap = (id: string) => {
    setTeams((prev) => ({ ...prev, [id]: prev[id] === 'A' ? 'B' : 'A' }))
    setSaved(false)
  }

  if (phase === 'select') {
    return (
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="mx-auto max-w-2xl"
      >
        <h1 className="text-center text-2xl font-black tracking-tight">¿Quiénes juegan hoy?</h1>
        <p className="mt-1 text-center text-sm text-ink-dim">
          La app arma los equipos más parejos con los overalls vigentes.
        </p>
        <div className="mt-6">
          <SelectPlayersStep
            players={players}
            selected={selected}
            onToggle={(id) =>
              setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
            }
          />
        </div>
        <div className="mt-8 flex justify-center">
          <Button onClick={buildTeams} disabled={selected.length < 2} className="w-full sm:w-auto sm:min-w-48">
            <Scale size={15} />
            Armar equipos
          </Button>
        </div>
      </motion.section>
    )
  }

  const sides = (['A', 'B'] as const).map((side) => {
    const ids = selected.filter((id) => teams[id] === side)
    const sum = ids.reduce((s, id) => s + (currentOverall(byId(id)) ?? FALLBACK_OVERALL), 0)
    const withStats = ids.map(byId).filter((p) => p.stats)
    let avgStats: PlayerStats | null = null
    if (withStats.length > 0) {
      avgStats = {} as PlayerStats
      for (const key of STAT_KEYS) {
        avgStats[key] = Math.round(
          withStats.reduce((s, p) => s + evolveStats(p.stats!, p, matches)[key], 0) / withStats.length,
        )
      }
    }
    return { side, ids, sum, avgStats }
  })
  const [sideA, sideB] = sides
  const total = sideA.sum + sideB.sum
  const diff = Math.abs(sideA.sum - sideB.sum)

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mx-auto max-w-2xl"
    >
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label="Volver"
          onClick={() => setPhase('select')}
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink-dim transition-colors hover:text-ink"
        >
          <ArrowLeft size={15} />
        </button>
        <h1 className="flex-1 truncate text-lg font-black tracking-tight">Los equipos de hoy</h1>
        <span className="shrink-0 rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink-dim">
          Opción {optionIndex + 1}/{options.length}
        </span>
      </div>

      <div className="mt-5 flex h-3 overflow-hidden rounded-full border border-line">
        <motion.div className={SIDE_STYLES.A.bar} animate={{ width: `${total ? (sideA.sum / total) * 100 : 50}%` }} />
        <div className="flex-1 bg-royal" />
      </div>
      <div className="mt-1.5 flex items-center justify-between text-xs font-semibold text-ink-dim">
        <span>Σ {sideA.sum}</span>
        <span className={diff <= 5 ? 'text-pitch' : diff <= 15 ? '' : 'text-amber-400'}>dif. {diff}</span>
        <span>Σ {sideB.sum}</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {sides.map(({ side, ids }) => (
          <div key={side}>
            <p className={`text-xs font-bold tracking-widest uppercase ${SIDE_STYLES[side].header}`}>
              {TEAM_LABELS[side]} · {ids.length}
            </p>
            <div className="mt-2 flex flex-col gap-2">
              {ids.map((id) => {
                const p = byId(id)
                const overall = currentOverall(p)
                return (
                  <motion.div key={id} layoutId={id}>
                    <PlayerChip
                      player={p}
                      onClick={() => swap(id)}
                      className={SIDE_STYLES[side].chip}
                      trailing={
                        <span className="shrink-0 text-xs font-black">
                          {p.position === 'GK' ? '🧤 ' : ''}
                          {overall ?? '??'}
                        </span>
                      }
                    />
                  </motion.div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-ink-dim">
        Tocá un jugador para cambiarlo de equipo. Los "??" cuentan como {FALLBACK_OVERALL}.
      </p>

      {sideA.avgStats && sideB.avgStats && (
        <div className="mt-6">
          <StatRadar stats={sideA.avgStats} label="Equipo A" compare={{ stats: sideB.avgStats, label: 'Equipo B' }} />
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Button variant="ghost" onClick={shuffle}>
          <Shuffle size={14} />
          Mezclar de nuevo
        </Button>
        <Button
          onClick={() => {
            saveLineup({ selected, teams, createdAt: new Date().toISOString() })
            setSaved(true)
          }}
          disabled={sideA.ids.length === 0 || sideB.ids.length === 0}
        >
          Guardar equipos
        </Button>
      </div>
      {saved && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-center text-sm font-semibold text-pitch"
        >
          ✓ Equipos guardados: van a aparecer solos al cargar el partido.
        </motion.p>
      )}
    </motion.section>
  )
}
