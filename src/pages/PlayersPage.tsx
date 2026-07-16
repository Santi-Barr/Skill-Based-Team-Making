import { Plus, UserPlus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import AddPlayerDialog from '../components/players/AddPlayerDialog'
import PlayerCard from '../components/players/PlayerCard'
import Button from '../components/ui/Button'
import { usePlayers } from '../hooks/usePlayers'

export default function PlayersPage() {
  const { players, addPlayer, removePlayer } = usePlayers()
  const [dialogOpen, setDialogOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <>
      {players.length === 0 ? (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex flex-col items-center gap-6 pt-10 text-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-pitch/20 blur-2xl" />
            <div className="relative flex size-20 items-center justify-center rounded-3xl border border-line bg-surface">
              <UserPlus className="text-pitch" size={34} />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight">Armá tu plantel</h1>
            <p className="mx-auto mt-2 max-w-md text-ink-dim">
              La historia empieza con los de siempre. Nombre, apodo y posición: menos de un minuto por jugador.
            </p>
          </div>
          <Button onClick={() => setDialogOpen(true)}>
            <UserPlus size={16} />
            Agregar el primero
          </Button>
        </motion.section>
      ) : (
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <h1 className="text-2xl font-black tracking-tight">Plantel</h1>
              <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink-dim">
                {players.length} {players.length === 1 ? 'jugador' : 'jugadores'}
              </span>
            </div>
            <Button onClick={() => setDialogOpen(true)}>
              <UserPlus size={16} />
              Agregar jugador
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {players.map((player, i) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  index={i}
                  onClick={() => navigate(`/jugadores/${player.id}`)}
                  onRemove={removePlayer}
                />
              ))}
            </AnimatePresence>
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line text-ink-dim transition-colors hover:border-pitch/50 hover:text-pitch"
            >
              <Plus size={20} />
              <span className="text-sm font-semibold">Agregar</span>
            </button>
          </div>
        </section>
      )}

      <AddPlayerDialog open={dialogOpen} onClose={() => setDialogOpen(false)} onAdd={addPlayer} />
    </>
  )
}
