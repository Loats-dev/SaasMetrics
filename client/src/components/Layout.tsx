import { Link, useLocation } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, BarChart3, CreditCard, Settings, LogOut, Zap, ChevronRight } from 'lucide-react'
import { User } from '../lib/api'

interface LayoutProps {
  children: React.ReactNode
  user: User
  onLogout: () => void
}

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/subscription', label: 'Subscription', icon: CreditCard },
  { path: '/settings', label: 'Settings', icon: Settings },
]

export function Layout({ children, user, onLogout }: LayoutProps) {
  const [location] = useLocation()

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0f1117' }}>
      {/* Sidebar — desktop */}
      <aside
        className="hidden lg:flex flex-col w-64 shrink-0 border-r"
        style={{ background: 'rgba(16,18,28,0.98)', borderColor: 'rgba(255,255,255,0.05)' }}
      >
        {/* Logo */}
        <div className="p-6 pb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
            >
              <Zap size={17} className="text-white" fill="white" />
            </div>
            <div>
              <h1 className="font-bold text-white font-heading text-[1.1rem] leading-none">SaasMetrics</h1>
              <p className="text-[10px] text-gray-600 mt-0.5">Analytics Platform</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-5 mb-4 h-px" style={{ background: 'rgba(255,255,255,0.05)' }} />

        {/* Nav */}
        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location === path
            return (
              <Link key={path} href={path}>
                <motion.div
                  whileHover={{ x: 2 }}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group relative ${
                    active ? 'text-white' : 'text-gray-500 hover:text-gray-200'
                  }`}
                  style={active ? {
                    background: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.1))',
                    border: '1px solid rgba(124,58,237,0.3)',
                  } : {}}
                >
                  <Icon size={17} className={active ? 'text-purple-400' : 'group-hover:text-gray-300 transition-colors'} />
                  <span className="font-medium text-[0.88rem]">{label}</span>
                  {active && (
                    <motion.div
                      layoutId="nav-dot"
                      className="ml-auto"
                    >
                      <ChevronRight size={14} className="text-purple-400 opacity-60" />
                    </motion.div>
                  )}
                </motion.div>
              </Link>
            )
          })}
        </nav>

        {/* User section */}
        <div className="p-4">
          <div className="mx-0 mb-3 h-px" style={{ background: 'rgba(255,255,255,0.05)' }} />
          <div className="flex items-center gap-3 px-2 py-2 mb-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate leading-tight">{user.name}</p>
              <p className="text-[10px] text-gray-600 truncate capitalize">{user.role}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 w-full px-3 py-2 text-gray-500 hover:text-red-400 rounded-xl transition-all text-sm group"
            style={{ ':hover': { background: 'rgba(239,68,68,0.08)' } } as any}
          >
            <LogOut size={15} />
            <span className="font-medium">Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile header */}
        <header
          className="lg:hidden flex items-center justify-between px-4 py-3 shrink-0"
          style={{ background: 'rgba(16,18,28,0.98)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
            >
              <Zap size={14} className="text-white" fill="white" />
            </div>
            <span className="font-bold text-white font-heading text-[1.05rem]">SaasMetrics</span>
          </div>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="max-w-7xl mx-auto px-4 py-6 lg:px-8 lg:py-8 pb-28 lg:pb-8"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Bottom nav — mobile */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 flex items-center justify-around px-2 z-40"
        style={{
          background: 'rgba(16,18,28,0.98)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          paddingBottom: 'max(env(safe-area-inset-bottom), 8px)',
          paddingTop: '8px',
        }}
      >
        {navItems.map(({ path, label, icon: Icon }) => {
          const active = location === path
          return (
            <Link key={path} href={path}>
              <div className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl cursor-pointer transition-all ${
                active ? 'text-purple-400' : 'text-gray-600 hover:text-gray-400'
              }`}
              style={active ? { background: 'rgba(124,58,237,0.12)' } : {}}>
                <Icon size={19} />
                <span className="text-[9px] font-semibold tracking-wide uppercase">{label}</span>
              </div>
            </Link>
          )
        })}
        <button
          onClick={onLogout}
          className="flex flex-col items-center gap-1 px-4 py-1.5 text-gray-600 hover:text-red-400 transition-all rounded-xl"
        >
          <LogOut size={19} />
          <span className="text-[9px] font-semibold tracking-wide uppercase">Out</span>
        </button>
      </nav>
    </div>
  )
}
