import { exportNamespace, importNamespace } from './storage'

export const BACKUP_FORMAT_VERSION = 1

export interface Backup {
  app: 'ultimate-football'
  formatVersion: number
  exportedAt: string
  entries: Record<string, string>
}

export function createBackup(): Backup {
  return {
    app: 'ultimate-football',
    formatVersion: BACKUP_FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    entries: exportNamespace(),
  }
}

export function backupFilename(): string {
  return `ultimate-football-${new Date().toISOString().slice(0, 10)}.json`
}

export function parseBackup(text: string): Backup | null {
  try {
    const data = JSON.parse(text) as Backup
    if (data?.app !== 'ultimate-football') return null
    if (typeof data.formatVersion !== 'number' || data.formatVersion > BACKUP_FORMAT_VERSION) return null
    if (!data.entries || typeof data.entries !== 'object' || Array.isArray(data.entries)) return null
    if (!Object.values(data.entries).every((value) => typeof value === 'string')) return null
    return data
  } catch {
    return null
  }
}

export interface BackupSummary {
  players: number
  matches: number
}

export function backupSummary(entries: Record<string, string>): BackupSummary {
  const count = (key: string): number => {
    try {
      const envelope = JSON.parse(entries[key] ?? '') as { data?: unknown }
      return Array.isArray(envelope.data) ? envelope.data.length : 0
    } catch {
      return 0
    }
  }
  return { players: count('players'), matches: count('matches') }
}

export function restoreBackup(backup: Backup): void {
  importNamespace(backup.entries)
}
