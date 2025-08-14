import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { Dashboard } from './pages/Dashboard'
import { Users } from './pages/Users'
import { Analytics } from './pages/Analytics'
import { Reports } from './pages/Reports'
import { Settings } from './pages/Settings'
import { useAppContext } from './contexts/AppContext'

function App() {
  const { loading } = useAppContext();
  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Sidebar />
        <main className="lg:pl-64">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:creatorId" element={<Users />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/analytics/:creatorId" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
