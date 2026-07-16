import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'

interface PagePlaceholderProps {
  icon: LucideIcon
  title: string
  description: string
  badge: string
}

export default function PagePlaceholder({ icon: Icon, title, description, badge }: PagePlaceholderProps) {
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
          <Icon className="text-pitch" size={34} />
        </div>
      </div>
      <div>
        <h1 className="text-3xl font-black tracking-tight">{title}</h1>
        <p className="mx-auto mt-2 max-w-md text-ink-dim">{description}</p>
      </div>
      <span className="rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold tracking-wide text-ink-dim uppercase">
        {badge}
      </span>
    </motion.section>
  )
}
