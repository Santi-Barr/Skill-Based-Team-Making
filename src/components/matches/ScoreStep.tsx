import { Minus } from 'lucide-react'
import { motion } from 'motion/react'
import { TEAM_LABELS } from '../../types/match'

interface ScoreStepProps {
  score: { a: number; b: number }
  onChange: (side: 'a' | 'b', delta: number) => void
}

const SIDES = [
  { key: 'a' as const, label: TEAM_LABELS.A, text: 'text-pitch', frame: 'border-pitch/40 hover:border-pitch/70' },
  { key: 'b' as const, label: TEAM_LABELS.B, text: 'text-royal', frame: 'border-royal/40 hover:border-royal/70' },
]

export default function ScoreStep({ score, onChange }: ScoreStepProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {SIDES.map(({ key, label, text, frame }) => (
        <div key={key} className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => onChange(key, 1)}
            className={`flex w-full flex-col items-center gap-2 rounded-3xl border bg-surface py-8 transition-all active:scale-[0.97] ${frame}`}
          >
            <span className={`text-xs font-bold tracking-widest uppercase ${text}`}>{label}</span>
            <motion.span
              key={score[key]}
              initial={{ scale: 1.35, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className={`text-8xl leading-none font-black tabular-nums ${text}`}
            >
              {score[key]}
            </motion.span>
            <span className="text-xs text-ink-dim">tocá para sumar</span>
          </button>
          <button
            type="button"
            aria-label={`Restar gol a ${label}`}
            onClick={() => onChange(key, -1)}
            disabled={score[key] === 0}
            className="flex size-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink-dim transition-all hover:text-ink disabled:opacity-30"
          >
            <Minus size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
