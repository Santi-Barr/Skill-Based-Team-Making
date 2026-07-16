import { motion } from 'motion/react'

const roadmap = [
  { step: 'Iteración 1', title: 'Jugadores', detail: 'El plantel del grupo, cada uno con su perfil.' },
  { step: 'Iteración 2', title: 'Las cartas', detail: 'Overall, radar y la identidad de cada jugador.' },
  { step: 'Iteración 3', title: 'Partidos', detail: 'Cargar un partido en menos de 90 segundos.' },
]

export default function DashboardPage() {
  return (
    <section className="flex flex-col items-center gap-10 pt-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4"
      >
        <span className="rounded-full border border-pitch/30 bg-pitch/10 px-4 py-1.5 text-xs font-bold tracking-widest text-pitch uppercase">
          Pretemporada
        </span>
        <h1 className="max-w-xl text-4xl font-black tracking-tight sm:text-5xl">
          La historia de tu grupo{' '}
          <span className="bg-linear-to-r from-pitch to-volt bg-clip-text text-transparent">
            empieza acá
          </span>
        </h1>
        <p className="max-w-md text-ink-dim">
          Esto no es una app para organizar partidos: es la memoria deportiva del grupo,
          partido a partido, temporada a temporada.
        </p>
      </motion.div>

      <div className="grid w-full gap-3 sm:grid-cols-3">
        {roadmap.map((item, i) => (
          <motion.article
            key={item.step}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 + i * 0.08, ease: 'easeOut' }}
            className="rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-pitch/40"
          >
            <p className="text-xs font-bold tracking-widest text-pitch uppercase">{item.step}</p>
            <h2 className="mt-1.5 font-bold">{item.title}</h2>
            <p className="mt-1 text-sm text-ink-dim">{item.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
