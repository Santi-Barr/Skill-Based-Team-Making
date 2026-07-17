import { Check, PartyPopper, Telescope } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { evolveStats } from '../algorithms/evolution'
import { aggregateStats } from '../algorithms/scouting'
import RevealGrid from '../components/preseason/RevealGrid'
import VotingRound from '../components/preseason/VotingRound'
import Button from '../components/ui/Button'
import { useMatches } from '../hooks/useMatches'
import { usePlayers } from '../hooks/usePlayers'
import { usePreseason } from '../hooks/usePreseason'
import type { PlayerStats } from '../types/player'
import type { PreseasonVote } from '../types/preseason'

type Phase = 'intro' | 'pick' | 'vote' | 'handoff' | 'reveal' | 'done'

export default function PreseasonPage() {
  const { players, updatePlayer } = usePlayers()
  const { matches } = useMatches()
  const { preseason, start, commitRound, reveal } = usePreseason()
  const [phase, setPhase] = useState<Phase>(() =>
    preseason?.status === 'revealed' ? 'done' : preseason?.status === 'in-progress' ? 'pick' : 'intro',
  )
  const [voterId, setVoterId] = useState<string | null>(null)
  const [targets, setTargets] = useState<string[]>([])
  const [targetIndex, setTargetIndex] = useState(0)
  const [roundVotes, setRoundVotes] = useState<PreseasonVote[]>([])
  const [confirmPartial, setConfirmPartial] = useState(false)
  const navigate = useNavigate()

  if (players.length < 2) return <Navigate to="/jugadores" replace />

  const votersDone = preseason?.votersDone ?? []
  const voter = players.find((p) => p.id === voterId)
  const target = players.find((p) => p.id === targets[targetIndex])

  const beginRound = (id: string) => {
    setVoterId(id)
    setTargets([id, ...players.filter((p) => p.id !== id).map((p) => p.id)])
    setTargetIndex(0)
    setRoundVotes([])
    setPhase('vote')
  }

  const submitTarget = (stats: PlayerStats) => {
    if (!voterId || !target) return
    const votes = [...roundVotes, { voterId, targetId: target.id, stats }]
    if (targetIndex + 1 < targets.length) {
      setRoundVotes(votes)
      setTargetIndex(targetIndex + 1)
    } else {
      commitRound(voterId, votes)
      setPhase('handoff')
    }
  }

  const doReveal = () => {
    const current = reveal()
    if (!current) return
    for (const p of players) {
      const agg = aggregateStats(current.votes, p.id)
      if (agg) updatePlayer(p.id, { stats: agg })
    }
    setPhase('reveal')
  }

  if (phase === 'reveal') {
    return (
      <RevealGrid
        players={players.map((p) => (p.stats ? { ...p, stats: evolveStats(p.stats, p, matches) } : p))}
        onDone={() => navigate('/jugadores')}
      />
    )
  }

  if (phase === 'vote' && voter && target) {
    return <VotingRound key={target.id} voter={voter} target={target} index={targetIndex} total={targets.length} onSubmit={submitTarget} />
  }

  if (phase === 'handoff' && voter) {
    return (
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6 pt-16 text-center"
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-pitch/20 blur-2xl" />
          <div className="relative flex size-20 items-center justify-center rounded-full border border-pitch/40 bg-surface">
            <Check className="text-pitch" size={34} />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">¡Listo, {voter.nickname?.trim() || voter.name}!</h1>
          <p className="mt-2 text-ink-dim">Tus votos quedaron sellados. Pasá el teléfono.</p>
        </div>
        <Button onClick={() => setPhase('pick')}>Soy el siguiente</Button>
      </motion.section>
    )
  }

  if (phase === 'pick') {
    const allDone = votersDone.length === players.length
    return (
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <div>
          <p className="text-xs font-bold tracking-widest text-royal uppercase">Pretemporada</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight">¿Quién tiene el teléfono?</h1>
          <p className="mt-2 text-sm text-ink-dim">
            Elegite. Vas a puntuar a todos en secreto — nadie ve tus votos.
          </p>
        </div>

        <div className="grid w-full max-w-lg grid-cols-2 gap-3 sm:grid-cols-3">
          {players.map((p) => {
            const done = votersDone.includes(p.id)
            return (
              <button
                key={p.id}
                type="button"
                disabled={done}
                onClick={() => beginRound(p.id)}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border border-line bg-surface p-4 transition-all ${
                  done ? 'opacity-50' : 'cursor-pointer hover:border-royal/60 active:scale-95'
                }`}
              >
                <span className="font-bold">{p.nickname?.trim() || p.name}</span>
                {done ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-pitch">
                    <Check size={12} /> Votó
                  </span>
                ) : (
                  <span className="text-xs text-ink-dim">Tocá para votar</span>
                )}
              </button>
            )
          })}
        </div>

        <p className="text-xs font-semibold text-ink-dim">
          {votersDone.length}/{players.length} votaron
        </p>

        {votersDone.length >= 2 &&
          (confirmPartial ? (
            <div className="flex flex-col items-center gap-2">
              <p className="text-sm text-ink-dim">Faltan {players.length - votersDone.length} por votar. ¿Revelar igual?</p>
              <div className="flex gap-2">
                <Button onClick={doReveal}>Sí, revelar</Button>
                <Button variant="ghost" onClick={() => setConfirmPartial(false)}>
                  Seguir votando
                </Button>
              </div>
            </div>
          ) : (
            <Button onClick={() => (allDone ? doReveal() : setConfirmPartial(true))}>
              <PartyPopper size={15} />
              Revelar las cartas
            </Button>
          ))}
      </motion.section>
    )
  }

  if (phase === 'done') {
    return (
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6 pt-16 text-center"
      >
        <PartyPopper className="text-gold" size={34} />
        <div>
          <h1 className="text-3xl font-black tracking-tight">Pretemporada completada</h1>
          <p className="mt-2 text-ink-dim">Las cartas ya son del grupo. Lo que diga el resto, a la cancha.</p>
        </div>
        <Button onClick={() => navigate('/jugadores')}>Ver el plantel</Button>
      </motion.section>
    )
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="flex flex-col items-center gap-6 pt-10 text-center"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-royal/25 blur-2xl" />
        <div className="relative flex size-20 items-center justify-center rounded-3xl border border-line bg-surface">
          <Telescope className="text-royal" size={34} />
        </div>
      </div>
      <div>
        <h1 className="text-3xl font-black tracking-tight">La pretemporada</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-dim">
          El teléfono va pasando de mano en mano. Cada uno se elige, se puntúa a sí mismo{' '}
          <em>(sin mentir)</em> y puntúa al resto en secreto. Cuando votaron todos… se revelan todas las
          cartas juntas.
        </p>
      </div>
      <Button
        onClick={() => {
          start()
          setPhase('pick')
        }}
      >
        <Telescope size={15} />
        Empezar el ritual
      </Button>
    </motion.section>
  )
}
