// Único módulo que toca localStorage. Si mañana hay backend, se reemplaza acá
// sin tocar el resto de la app.
const NAMESPACE = 'ultfootball'

interface Envelope<T> {
  version: number
  data: T
}

function fullKey(key: string): string {
  return `${NAMESPACE}:${key}`
}

export function loadData<T>(key: string, expectedVersion: number): T | null {
  const raw = localStorage.getItem(fullKey(key))
  if (!raw) return null
  try {
    const envelope = JSON.parse(raw) as Envelope<T>
    if (envelope.version !== expectedVersion) {
      // Nunca pisar datos de otra versión sin resguardo: la historia del grupo es sagrada.
      localStorage.setItem(`${fullKey(key)}:backup-v${envelope.version}`, raw)
      return null
    }
    return envelope.data
  } catch {
    return null
  }
}

export function saveData<T>(key: string, version: number, data: T): void {
  const envelope: Envelope<T> = { version, data }
  localStorage.setItem(fullKey(key), JSON.stringify(envelope))
}

export function removeData(key: string): void {
  localStorage.removeItem(fullKey(key))
}
