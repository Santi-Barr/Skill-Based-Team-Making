import { Database, History, Home, Scale, Swords, Users } from 'lucide-react'
import { motion } from 'motion/react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

const navItems = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/jugadores', label: 'Jugadores', icon: Users },
  { to: '/equipos', label: 'Equipos', icon: Scale },
  { to: '/partidos', label: 'Partidos', icon: Swords },
  { to: '/historial', label: 'Historial', icon: History },
]

export default function AppShell() {
  const { pathname } = useLocation()

  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-4">
      <header className="flex items-center justify-between py-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⚽</span>
          <span className="bg-linear-to-r from-pitch to-volt bg-clip-text text-lg font-black tracking-tight text-transparent">
            ULTIMATE FOOTBALL
          </span>
        </div>
        <Link
          to="/respaldo"
          aria-label="Respaldo"
          className="flex size-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-dim transition-colors hover:text-ink"
        >
          <Database size={15} />
        </Link>
      </header>

      <nav className="flex gap-1 rounded-2xl border border-line bg-surface/70 p-1.5 backdrop-blur">
        {navItems.map(({ to, label, icon: Icon }) => {
          const active = pathname === to
          return (
            <NavLink
              key={to}
              to={to}
              className="relative flex flex-1 items-center justify-center rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-dim transition-colors hover:text-ink"
            >
              {active && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-xl bg-surface-2 shadow-[0_0_18px_-4px] shadow-pitch/40"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
              <span className={`relative flex items-center gap-2 ${active ? 'text-pitch' : ''}`}>
                <Icon size={16} />
                <span className="hidden sm:inline">{label}</span>
              </span>
            </NavLink>
          )
        })}
      </nav>

      <main className="flex-1 py-8">
        <Outlet />
      </main>
    </div>
  )
}
