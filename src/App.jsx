import React, { useState } from 'react'
import AppShell from './components/Layout/AppShell'
import Dashboard from './pages/Dashboard'
import Documents from './pages/Documents'
import Frameworks from './pages/Frameworks'
import Insights from './pages/Insights'
import Alerts from './pages/Alerts'
import Teams from './pages/Teams'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />
      case 'documents':
        return <Documents />
      case 'frameworks':
        return <Frameworks />
      case 'insights':
        return <Insights />
      case 'alerts':
        return <Alerts />
      case 'teams':
        return <Teams />
      default:
        return <Dashboard onNavigate={setCurrentPage} />
    }
  }

  return (
    <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </AppShell>
  )
}

export default App