import type { ReactNode } from 'react'
import type { Player } from '../../types/player'
import { gradientFor, initialsOf } from './identity'

interface PlayerChipProps {
  player: Player
  onClick?: () => void
  className?: string
  trailing?: ReactNode
}

export default function PlayerChip({ player, onClick, className = '', trailing }: PlayerChipProps) {
  const display = player.nickname?.trim() || player.name
  const content = (
    <>
      <span
        className={`flex size-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-[10px] font-black text-night ${gradientFor(display.toLowerCase())}`}
      >
        {initialsOf(display)}
      </span>
      <span className="min-w-0 flex-1 truncate text-left">{display}</span>
      {trailing}
    </>
  )
  const base = `flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${className}`

  if (!onClick) return <div className={base}>{content}</div>

  return (
    <button type="button" onClick={onClick} className={`${base} cursor-pointer active:scale-95`}>
      {content}
    </button>
  )
}
