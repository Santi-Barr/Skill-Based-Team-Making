const GRADIENTS = [
  'from-emerald-400 to-cyan-400',
  'from-violet-500 to-fuchsia-400',
  'from-amber-400 to-orange-500',
  'from-sky-400 to-indigo-500',
  'from-rose-400 to-red-500',
  'from-lime-400 to-emerald-500',
]

// Determinista sobre la identidad: el mismo apodo conserva sus colores para siempre.
export function gradientFor(seed: string): string {
  let hash = 0
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  return GRADIENTS[hash % GRADIENTS.length]
}

export function displayName(player: { name: string; nickname?: string }): string {
  return player.nickname?.trim() || player.name
}

export function initialsOf(text: string): string {
  const words = text.trim().split(/\s+/).slice(0, 2)
  return words.map((w) => [...w][0]?.toUpperCase() ?? '').join('') || '?'
}
