import { Outlet, Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, Users, BarChart2, User, Bell } from 'lucide-react'
import useAppStore from '@/stores/useAppStore'

export default function Layout() {
  const { streak, points } = useAppStore()
  const location = useLocation()
  const hideNav = location.pathname === '/'

  const navItems = [
    { name: 'Home', path: '/dashboard', icon: Home },
    { name: 'Aprender', path: '/aprender', icon: BookOpen },
    { name: 'Comunidade', path: '/comunidade', icon: Users },
    { name: 'Progresso', path: '/progresso', icon: BarChart2 },
    { name: 'Perfil', path: '/perfil', icon: User },
  ]

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {!hideNav && (
        <aside className="hidden md:flex flex-col w-64 border-r bg-card">
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-sm">
              S
            </div>
            <span className="font-bold text-xl tracking-tight">Bosque da Vida</span>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${location.pathname === item.path ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </nav>
        </aside>
      )}

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {!hideNav && (
          <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b bg-card shrink-0 z-10 shadow-sm">
            <div className="md:hidden flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
                S
              </div>
              <span className="font-bold tracking-tight">Bosque da Vida</span>
            </div>
            <div className="hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-orange-100/80 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-3 py-1 rounded-full text-sm font-bold shadow-sm border border-orange-200 dark:border-orange-900/50">
                <span>🔥</span>
                <span>{streak} Dias</span>
              </div>
              <div className="flex items-center gap-1.5 bg-green-100/80 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-3 py-1 rounded-full text-sm font-bold shadow-sm border border-green-200 dark:border-green-900/50">
                <span>🌱</span>
                <span>{points} pts</span>
              </div>
              <button className="relative p-2 rounded-full hover:bg-muted transition-colors ml-2">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-2 w-2.5 h-2.5 rounded-full bg-destructive border-2 border-card" />
              </button>
            </div>
          </header>
        )}

        <div className="flex-1 overflow-y-auto pb-20 md:pb-0 relative scroll-smooth bg-muted/20">
          <Outlet />
        </div>
      </main>

      {!hideNav && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t bg-card/80 backdrop-blur-lg flex items-center justify-around px-2 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 p-2 w-full rounded-lg transition-colors ${location.pathname === item.path ? 'text-primary font-medium' : 'text-muted-foreground'}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px]">{item.name}</span>
            </Link>
          ))}
        </nav>
      )}
    </div>
  )
}
