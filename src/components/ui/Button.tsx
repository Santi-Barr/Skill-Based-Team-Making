import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'ghost' | 'danger'
type Size = 'md' | 'sm'

const variants: Record<Variant, string> = {
  primary:
    'bg-linear-to-r from-pitch to-volt font-bold text-night shadow-[0_0_24px_-8px] shadow-pitch/60 hover:brightness-110',
  ghost: 'border border-line bg-surface-2 font-semibold text-ink-dim hover:border-ink-dim/50 hover:text-ink',
  danger: 'border border-red-400/40 bg-red-400/10 font-semibold text-red-300 hover:bg-red-400/20',
}

const sizes: Record<Size, string> = {
  md: 'px-4 py-2.5 text-sm',
  sm: 'px-3 py-1.5 text-xs',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export default function Button({ variant = 'primary', size = 'md', type = 'button', className = '', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl transition-all active:scale-95 disabled:pointer-events-none disabled:opacity-40 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}
