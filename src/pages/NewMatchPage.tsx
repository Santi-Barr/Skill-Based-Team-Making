import { ArrowLeft, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import type { ParticipantDetail } from '../components/matches/HeroesStep'
import HeroesStep from '../components/matches/HeroesStep'
import ScoreStep from '../components/matches/ScoreStep'
import SelectPlayersStep from '../components/matches/SelectPlayersStep'
import TeamsStep from '../components/matches/TeamsStep'
import Button from '../components/ui/Button'
import { useMatches } from '../hooks/useMatches'
import { usePlayers } from '../hooks/usePlayers'
import { clearLineup, getLineup } from '../services/lineupRepository'
import type { TeamSide } from '../types/match'
import { todayKey } from '../utils/dates'

const STEP_TITLES = ['¿Quiénes jugaron?', 'Armá los equipos', '¿Cómo salió?', 'Los protagonistas']

export default function NewMatchPage() {
  const { players } = usePlayers()
  const { addMatch } = useMatches()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const [teams, setTeams] = useState<Record<string, TeamSide>>({})
  const [score, setScore] = useState({ a: 0, b: 0 })
  const [details, setDetails] = useState<Record<string, ParticipantDetail>>({})
  const [mvpId, setMvpId] = useState<string | null>(null)
  const [playedAt, setPlayedAt] = useState(todayKey)
  const [lineup] = useState(() => getLineup())

  if (players.length < 2) return <Navigate to="/jugadores" replace />

  const lineupValid =
    lineup !== null &&
    lineup.selected.length >= 2 &&
    lineup.selected.every((id) => players.some((p) => p.id === id)) &&
    lineup.selected.some((id) => lineup.teams[id] === 'A') &&
    lineup.selected.some((id) => lineup.teams[id] === 'B')

  const useLineup = () => {
    if (!lineupValid || !lineup) return
    setSelected(lineup.selected)
    setTeams(lineup.teams)
    setStep(2)
  }

  const participants = players.filter((p) => selected.includes(p.id))
  const teamCounts = { A: 0, B: 0 }
  for (const id of selected) if (teams[id]) teamCounts[teams[id]]++

  const toggleSelected = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  // Reparto inicial alternado; conserva lo ya asignado si volvés para atrás.
  const goToTeams = () => {
    setTeams((prev) => {
      const next: Record<string, TeamSide> = {}
      selected.forEach((id, i) => {
        next[id] = prev[id] ?? (i % 2 === 0 ? 'A' : 'B')
      })
      return next
    })
    setStep(1)
  }

  const toggleTeam = (id: string) => setTeams((prev) => ({ ...prev, [id]: prev[id] === 'A' ? 'B' : 'A' }))

  const applyDelta = (id: string, field: keyof ParticipantDetail, delta: number) =>
    setDetails((prev) => {
      const current = prev[id] ?? { goals: 0, assists: 0 }
      return { ...prev, [id]: { ...current, [field]: Math.max(0, current[field] + delta) } }
    })

  const save = () => {
    const saved = addMatch({
      playedAt,
      score,
      participants: selected.map((id) => ({
        playerId: id,
        team: teams[id],
        goals: details[id]?.goals ?? 0,
        assists: details[id]?.assists ?? 0,
      })),
      mvpId: mvpId ?? undefined,
    })
    clearLineup()
    navigate(`/partidos/${saved.id}/reveal`)
  }

  const canContinue = [selected.length >= 2, teamCounts.A >= 1 && teamCounts.B >= 1, true, true][step]

  const advance = () => {
    if (step === 0) goToTeams()
    else if (step === 3) save()
    else setStep(step + 1)
  }

  return (
    <section className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label={step === 0 ? 'Cancelar' : 'Volver'}
          onClick={() => (step === 0 ? navigate('/partidos') : setStep(step - 1))}
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink-dim transition-colors hover:text-ink"
        >
          {step === 0 ? <X size={15} /> : <ArrowLeft size={15} />}
        </button>
        <h1 className="flex-1 truncate text-lg font-black tracking-tight">{STEP_TITLES[step]}</h1>
        <input
          type="date"
          aria-label="Fecha del partido"
          value={playedAt}
          onChange={(e) => setPlayedAt(e.target.value || todayKey())}
          className="shrink-0 rounded-lg border border-line bg-surface-2 px-2 py-1.5 text-xs font-semibold text-ink-dim"
        />
      </div>

      <div className="mt-3 h-1 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className="h-full bg-linear-to-r from-pitch to-volt"
          animate={{ width: `${((step + 1) / 4) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="mt-6"
      >
        {step === 0 && (
          <>
            {lineupValid && (
              <button
                type="button"
                onClick={useLineup}
                className="mb-4 flex w-full items-center justify-between gap-3 rounded-2xl border border-volt/40 bg-volt/10 p-4 text-left transition-all hover:border-volt/70 active:scale-[0.99]"
              >
                <div>
                  <p className="font-bold">⚡ Equipos ya armados</p>
                  <p className="text-sm text-ink-dim">Los guardaste desde Equipos — saltá directo al resultado.</p>
                </div>
                <span className="shrink-0 text-sm font-bold text-volt">Usarlos →</span>
              </button>
            )}
            <SelectPlayersStep players={players} selected={selected} onToggle={toggleSelected} />
          </>
        )}
        {step === 1 && <TeamsStep players={participants} teams={teams} onToggle={toggleTeam} />}
        {step === 2 && (
          <ScoreStep
            score={score}
            onChange={(side, delta) => setScore((s) => ({ ...s, [side]: Math.max(0, s[side] + delta) }))}
          />
        )}
        {step === 3 && (
          <HeroesStep
            players={participants}
            teams={teams}
            score={score}
            details={details}
            onDelta={applyDelta}
            mvpId={mvpId}
            onMvp={(id) => setMvpId((prev) => (prev === id ? null : id))}
          />
        )}
      </motion.div>

      <div className="mt-8 flex justify-center">
        <Button onClick={advance} disabled={!canContinue} className="w-full sm:w-auto sm:min-w-48">
          {step === 3 ? 'Guardar partido' : 'Continuar'}
        </Button>
      </div>
    </section>
  )
}
