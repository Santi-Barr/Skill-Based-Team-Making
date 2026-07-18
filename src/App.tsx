import { Navigate, Route, Routes } from 'react-router'
import AppShell from './components/layout/AppShell'
import BackupPage from './pages/BackupPage'
import DashboardPage from './pages/DashboardPage'
import HistoryPage from './pages/HistoryPage'
import MatchesPage from './pages/MatchesPage'
import MatchRevealPage from './pages/MatchRevealPage'
import NewMatchPage from './pages/NewMatchPage'
import PlayerDetailPage from './pages/PlayerDetailPage'
import PlayersPage from './pages/PlayersPage'
import PreseasonPage from './pages/PreseasonPage'
import TeamsPage from './pages/TeamsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/jugadores" element={<PlayersPage />} />
        <Route path="/jugadores/:id" element={<PlayerDetailPage />} />
        <Route path="/pretemporada" element={<PreseasonPage />} />
        <Route path="/equipos" element={<TeamsPage />} />
        <Route path="/respaldo" element={<BackupPage />} />
        <Route path="/partidos" element={<MatchesPage />} />
        <Route path="/partidos/nuevo" element={<NewMatchPage />} />
        <Route path="/partidos/:id/reveal" element={<MatchRevealPage />} />
        <Route path="/historial" element={<HistoryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
