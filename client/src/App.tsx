import { useState, useEffect } from 'react'
import { Switch, Route, useLocation } from 'wouter'
import { useAuth } from './hooks/use-auth'
import { Layout } from './components/Layout'
import { ToastProvider } from './components/Toast'
import { OnboardingModal } from './components/OnboardingModal'
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { Analytics } from './pages/Analytics'
import { Subscription } from './pages/Subscription'
import { Settings } from './pages/Settings'

function AppShell() {
  const { user, loading, isAuthenticated, logout, updateUser } = useAuth()
  const [location, navigate] = useLocation()
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    if (!loading && isAuthenticated) {
      const seen = localStorage.getItem(`onboarding_seen_${user?.id}`)
      if (!seen) {
        setShowOnboarding(true)
      }
    }
  }, [loading, isAuthenticated, user?.id])

  const handleOnboardingClose = () => {
    setShowOnboarding(false)
    localStorage.setItem(`onboarding_seen_${user?.id}`, 'true')
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0f1117' }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <div className="flex gap-1.5">
            {[0, 0.15, 0.3].map(d => (
              <div key={d} className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: `${d}s` }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Not logged in: show landing (/) or login (/login)
  if (!isAuthenticated) {
    return (
      <Switch>
        <Route path="/login" component={Login} />
        <Route component={Landing} />
      </Switch>
    )
  }

  // Logged in: app routes
  return (
    <Layout user={user!} onLogout={handleLogout}>
      {showOnboarding && <OnboardingModal onClose={handleOnboardingClose} />}
      <Switch>
        <Route path="/">
          <Dashboard user={user!} />
        </Route>
        <Route path="/analytics" component={Analytics} />
        <Route path="/subscription" component={Subscription} />
        <Route path="/settings">
          <Settings user={user!} onUpdate={updateUser} onLogout={handleLogout} />
        </Route>
        <Route>
          <Dashboard user={user!} />
        </Route>
      </Switch>
    </Layout>
  )
}

export function App() {
  return (
    <ToastProvider>
      <AppShell />
    </ToastProvider>
  )
}
