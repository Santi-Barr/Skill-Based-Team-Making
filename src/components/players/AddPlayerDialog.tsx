import type { LucideIcon } from 'lucide-react'
import { Compass, Hand, Shield, Target, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { FormEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import type { NewPlayer, Position } from '../../types/player'
import { POSITIONS } from '../../types/player'
import Button from '../ui/Button'
import type { PlayerCardData } from './PlayerCard'
import PlayerCard from './PlayerCard'

const POSITION_ICONS: Record<Position, LucideIcon> = {
  GK: Hand,
  DEF: Shield,
  MID: Compass,
  FWD: Target,
}

const inputClass =
  'w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim/50 outline-none transition-all focus:border-pitch/60 focus:shadow-[0_0_16px_-6px] focus:shadow-pitch/40'

interface AddPlayerDialogProps {
  open: boolean
  onClose: () => void
  onAdd: (input: NewPlayer) => void
}

export default function AddPlayerDialog({ open, onClose, onAdd }: AddPlayerDialogProps) {
  const [name, setName] = useState('')
  const [nickname, setNickname] = useState('')
  const [dorsal, setDorsal] = useState('')
  const [position, setPosition] = useState<Position | null>(null)
  const [justAdded, setJustAdded] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    nameRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    if (!justAdded) return
    const timer = setTimeout(() => setJustAdded(null), 1800)
    return () => clearTimeout(timer)
  }, [justAdded])

  const parsedDorsal = (() => {
    const n = Number.parseInt(dorsal, 10)
    return Number.isInteger(n) && n >= 1 && n <= 99 ? n : undefined
  })()

  const draft: PlayerCardData = {
    id: 'preview',
    name: name.trim() || 'Tu jugador',
    nickname: nickname.trim() || undefined,
    dorsal: parsedDorsal,
    position: position ?? undefined,
    createdAt: '',
  }

  const canSubmit = name.trim().length > 0 && position !== null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!canSubmit || !position) return
    onAdd({
      name: name.trim(),
      nickname: nickname.trim() || undefined,
      dorsal: parsedDorsal,
      position,
    })
    setJustAdded(nickname.trim() || name.trim())
    setName('')
    setNickname('')
    setDorsal('')
    nameRef.current?.focus()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-night/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl border border-line bg-surface p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black tracking-tight">Nuevo jugador</h2>
              <button
                type="button"
                aria-label="Cerrar diálogo"
                onClick={onClose}
                className="flex size-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink-dim transition-colors hover:text-ink"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 grid gap-6 sm:grid-cols-[1fr_190px]">
              <div className="flex flex-col gap-4">
                <div>
                  <label htmlFor="player-name" className="mb-1.5 block text-xs font-semibold text-ink-dim">
                    Nombre *
                  </label>
                  <input
                    id="player-name"
                    ref={nameRef}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juan Pérez"
                    maxLength={40}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-[1fr_92px] gap-3">
                  <div>
                    <label htmlFor="player-nickname" className="mb-1.5 block text-xs font-semibold text-ink-dim">
                      Apodo
                    </label>
                    <input
                      id="player-nickname"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      placeholder="El Pipa"
                      maxLength={20}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="player-dorsal" className="mb-1.5 block text-xs font-semibold text-ink-dim">
                      Dorsal
                    </label>
                    <input
                      id="player-dorsal"
                      value={dorsal}
                      onChange={(e) => setDorsal(e.target.value)}
                      placeholder="10"
                      inputMode="numeric"
                      maxLength={2}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-ink-dim">Posición *</p>
                  <div className="grid grid-cols-2 gap-2">
                    {POSITIONS.map(({ value, label }) => {
                      const Icon = POSITION_ICONS[value]
                      const selected = position === value
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setPosition(value)}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
                            selected
                              ? 'border-pitch/70 bg-pitch/10 text-pitch'
                              : 'border-line bg-surface-2 text-ink-dim hover:text-ink'
                          }`}
                        >
                          <Icon size={15} />
                          {label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <p className="text-xs font-semibold tracking-widest text-ink-dim uppercase">Vista previa</p>
                <div className="w-44">
                  <PlayerCard player={draft} />
                </div>
                <AnimatePresence>
                  {justAdded && (
                    <motion.p
                      key={justAdded}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs font-semibold text-pitch"
                    >
                      ✓ {justAdded} al plantel
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-end gap-2 sm:col-span-2">
                <Button variant="ghost" onClick={onClose}>
                  Cerrar
                </Button>
                <Button type="submit" disabled={!canSubmit}>
                  Agregar al plantel
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
