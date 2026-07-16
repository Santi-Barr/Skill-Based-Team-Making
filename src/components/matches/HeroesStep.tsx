import { Minus, Plus, Star } from 'lucide-react'
import type { TeamSide } from '../../types/match'
import { TEAM_LABELS } from '../../types/match'
import type { Player } from '../../types/player'
import { gradientFor, initialsOf } from '../players/identity'

export interface ParticipantDetail {
  goals: number
  assists: number
}

interface HeroesStepProps {
  players: Player[]
  teams: Record<string, TeamSide>
  score: { a: number; b: number }
  details: Record<string, ParticipantDetail>
  onDelta: (id: string, field: keyof ParticipantDetail, delta: number) => void
  mvpId: string | null
  onMvp: (id: string) => void
}

function Stepper({ label, value, onDelta }: { label: string; value: number; onDelta: (delta: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label={`Restar ${label}`}
        onClick={() => onDelta(-1)}
        disabled={value === 0}
        className="flex size-6 items-center justify-center rounded-md border border-line bg-surface-2 text-ink-dim transition-all hover:text-ink disabled:opacity-30"
      >
        <Minus size={11} />
      </button>
      <span className="w-10 text-center text-sm font-bold tabular-nums">
        {label} {value}
      </span>
      <button
        type="button"
        aria-label={`Sumar ${label}`}
        onClick={() => onDelta(1)}
        className="flex size-6 items-center justify-center rounded-md border border-line bg-surface-2 text-ink-dim transition-all hover:text-pitch"
      >
        <Plus size={11} />
      </button>
    </div>
  )
}

export default function HeroesStep({ players, teams, score, details, onDelta, mvpId, onMvp }: HeroesStepProps) {
  return (
    <div className="flex flex-col gap-6">
      {(['A', 'B'] as const).map((side) => {
        const sidePlayers = players.filter((p) => teams[p.id] === side)
        const sideScore = side === 'A' ? score.a : score.b
        const assigned = sidePlayers.reduce((sum, p) => sum + (details[p.id]?.goals ?? 0), 0)
        return (
          <section key={side}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className={`text-xs font-bold tracking-widest uppercase ${side === 'A' ? 'text-pitch' : 'text-royal'}`}>
                {TEAM_LABELS[side]}
              </p>
              <p className={`text-xs font-semibold ${assigned > sideScore ? 'text-amber-400' : 'text-ink-dim'}`}>
                {assigned > sideScore
                  ? `⚽ ${assigned} cargados — el resultado dice ${sideScore}`
                  : `⚽ ${assigned}/${sideScore} asignados`}
              </p>
            </div>
            <div className="mt-2 flex flex-col gap-2">
              {sidePlayers.map((player) => {
                const display = player.nickname?.trim() || player.name
                const detail = details[player.id] ?? { goals: 0, assists: 0 }
                const isMvp = mvpId === player.id
                return (
                  <div key={player.id} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2">
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-[10px] font-black text-night ${gradientFor(display.toLowerCase())}`}
                    >
                      {initialsOf(display)}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">{display}</span>
                    <Stepper label="⚽" value={detail.goals} onDelta={(d) => onDelta(player.id, 'goals', d)} />
                    <Stepper label="🅰️" value={detail.assists} onDelta={(d) => onDelta(player.id, 'assists', d)} />
                    <button
                      type="button"
                      aria-label={`MVP ${display}`}
                      onClick={() => onMvp(player.id)}
                      className={`transition-all active:scale-90 ${isMvp ? 'text-gold' : 'text-ink-dim hover:text-gold/70'}`}
                    >
                      <Star size={17} fill={isMvp ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
      <p className="text-center text-xs text-ink-dim">La estrella corona al MVP del partido.</p>
    </div>
  )
}
