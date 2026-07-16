import { Swords } from 'lucide-react'
import PagePlaceholder from '../components/PagePlaceholder'

export default function MatchesPage() {
  return (
    <PagePlaceholder
      icon={Swords}
      title="Partidos"
      description="Cargar un partido va a llevar menos de 90 segundos y se va a sentir como un ritual, no como un formulario."
      badge="Llega en la Iteración 3"
    />
  )
}
