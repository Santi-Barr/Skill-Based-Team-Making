import { Download, Upload } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import type { Backup } from '../services/backupService'
import {
  backupFilename,
  backupSummary,
  createBackup,
  parseBackup,
  restoreBackup,
} from '../services/backupService'
import Button from '../components/ui/Button'
import { exportNamespace } from '../services/storage'

type ImportState =
  | { kind: 'idle' }
  | { kind: 'error'; message: string }
  | { kind: 'confirm'; backup: Backup }

export default function BackupPage() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [importState, setImportState] = useState<ImportState>({ kind: 'idle' })
  const [exported, setExported] = useState(false)

  const current = backupSummary(exportNamespace())

  const download = () => {
    const backup = createBackup()
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = backupFilename()
    anchor.click()
    URL.revokeObjectURL(url)
    setExported(true)
  }

  const onFile = async (file: File | undefined) => {
    if (!file) return
    const backup = parseBackup(await file.text())
    if (!backup) {
      setImportState({ kind: 'error', message: 'Ese archivo no parece un respaldo de Ultimate Football.' })
    } else {
      setImportState({ kind: 'confirm', backup })
    }
    if (fileRef.current) fileRef.current.value = ''
  }

  const confirmRestore = () => {
    if (importState.kind !== 'confirm') return
    restoreBackup(importState.backup)
    // Recarga completa: todos los hooks re-leen el estado importado.
    window.location.assign('/')
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mx-auto max-w-xl"
    >
      <h1 className="text-2xl font-black tracking-tight">Respaldo</h1>
      <p className="mt-1 text-sm text-ink-dim">
        La historia del grupo vive en este navegador. Descargala cada tanto y guardala donde no se pierda.
      </p>

      <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center gap-3">
          <Download className="shrink-0 text-pitch" size={20} />
          <div className="min-w-0 flex-1">
            <h2 className="font-bold">Exportar</h2>
            <p className="text-sm text-ink-dim">
              Todo en un JSON: {current.players} {current.players === 1 ? 'jugador' : 'jugadores'} ·{' '}
              {current.matches} {current.matches === 1 ? 'partido' : 'partidos'}, votos y equipos incluidos.
            </p>
          </div>
          <Button onClick={download}>Descargar</Button>
        </div>
        {exported && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 text-sm font-semibold text-pitch"
          >
            ✓ Respaldo descargado.
          </motion.p>
        )}
      </div>

      <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center gap-3">
          <Upload className="shrink-0 text-royal" size={20} />
          <div className="min-w-0 flex-1">
            <h2 className="font-bold">Importar</h2>
            <p className="text-sm text-ink-dim">Restaurá un respaldo en este dispositivo.</p>
          </div>
          <Button variant="ghost" onClick={() => fileRef.current?.click()}>
            Elegir archivo
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
        </div>

        {importState.kind === 'error' && (
          <p className="mt-3 text-sm font-semibold text-red-300">{importState.message}</p>
        )}

        {importState.kind === 'confirm' && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-xl border border-red-400/40 bg-red-400/10 p-4"
          >
            {(() => {
              const incoming = backupSummary(importState.backup.entries)
              const exportedAt = importState.backup.exportedAt.slice(0, 10)
              const n = (count: number, singular: string, plural: string) =>
                `${count} ${count === 1 ? singular : plural}`
              return (
                <p className="text-sm">
                  El archivo (del {exportedAt}) trae{' '}
                  <strong>{n(incoming.players, 'jugador', 'jugadores')}</strong> y{' '}
                  <strong>{n(incoming.matches, 'partido', 'partidos')}</strong>, y va a{' '}
                  <strong>reemplazar todo</strong> lo que hay acá ({n(current.players, 'jugador', 'jugadores')},{' '}
                  {n(current.matches, 'partido', 'partidos')}).
                </p>
              )
            })()}
            <div className="mt-3 flex gap-2">
              <Button variant="danger" onClick={confirmRestore}>
                Sí, reemplazar todo
              </Button>
              <Button variant="ghost" onClick={() => setImportState({ kind: 'idle' })}>
                Cancelar
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  )
}
