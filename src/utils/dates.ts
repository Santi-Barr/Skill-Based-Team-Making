function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function todayKey(): string {
  return toDateKey(new Date())
}

export function formatMatchDate(isoDate: string): string {
  const now = new Date()
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (isoDate === toDateKey(now)) return 'Hoy'
  if (isoDate === toDateKey(yesterday)) return 'Ayer'
  const [year, month, day] = isoDate.split('-')
  return `${day}/${month}/${year.slice(2)}`
}
