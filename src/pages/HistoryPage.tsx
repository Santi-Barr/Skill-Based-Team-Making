import { History } from 'lucide-react'
import PagePlaceholder from '../components/PagePlaceholder'

export default function HistoryPage() {
  return (
    <PagePlaceholder
      icon={History}
      title="Historial"
      description="La memoria del grupo: el timeline de partidos, las rachas y las estadísticas que generan conversación."
      badge="Llega en la Iteración 5"
    />
  )
}
