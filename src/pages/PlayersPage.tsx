import { Users } from 'lucide-react'
import PagePlaceholder from '../components/PagePlaceholder'

export default function PlayersPage() {
  return (
    <PagePlaceholder
      icon={Users}
      title="Jugadores"
      description="Acá va a vivir el plantel: las cartas, el overall, el radar y la identidad de cada uno dentro del grupo."
      badge="Llega en la Iteración 1"
    />
  )
}
