import { Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { publicNavItems } from '../../constants/routes.js'
import { useTheme } from '../../hooks/useTheme.js'
import { Button } from '../common/Button.jsx'

export function PublicLayout() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-glow">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-lg font-extrabold text-slate-950 dark:text-white">BlockVote</span>
              <span className="hidden text-xs font-semibold text-slate-500 dark:text-slate-400 sm:block">Secure decentralized voting</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {publicNavItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={({ isActive }) => `text-sm font-semibold transition ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary dark:text-slate-300'}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Link to="/login"><Button variant="outline">Log in</Button></Link>
            <Link to="/register"><Button>Register</Button></Link>
          </div>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {menuOpen ? (
          <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden">
            <nav className="grid gap-2">
              {publicNavItems.map((item) => (
                <Link key={item.path} to={item.path} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link to="/login"><Button variant="outline" className="w-full">Log in</Button></Link>
                <Link to="/register"><Button className="w-full">Register</Button></Link>
              </div>
            </nav>
          </div>
        ) : null}
      </header>
      <Outlet />
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
          <div>
            <div className="flex items-center gap-2 text-lg font-extrabold text-slate-950 dark:text-white">
              <ShieldCheck className="h-5 w-5 text-primary" />
              BlockVote
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">Secure Decentralized Blockchain Voting Platform for transparent elections, private voter identity, and auditable results.</p>
          </div>
          <div>
            <h3 className="font-bold">Platform</h3>
            <div className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Link to="/features">Features</Link>
              <Link to="/blockchain">How Blockchain Works</Link>
              <Link to="/faq">FAQ</Link>
            </div>
          </div>
          <div>
            <h3 className="font-bold">Access</h3>
            <div className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Link to="/login">Election Portal</Link>
              <Link to="/register">Voter Registration</Link>
              <Link to="/contact">Support</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
