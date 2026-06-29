import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/common/Card.jsx'
import { authHighlights } from '../../constants/routes.js'

export function AuthShell({ title, description, children }) {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div className="hidden lg:block">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-lg font-extrabold">
          <ShieldCheck className="h-6 w-6 text-primary" />
          BlockVote
        </Link>
        <h1 className="max-w-xl text-4xl font-extrabold text-slate-950 dark:text-white">Secure access for election teams and verified voters</h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">Authentication is mocked for frontend development while preserving the routes, validation, role handling, and JWT storage points needed for backend integration.</p>
        <div className="mt-8 grid gap-3">
          {authHighlights.map((item) => (
            <Card key={item.title} className="flex items-center gap-3 p-4">
              <item.icon className="h-5 w-5 text-primary" />
              <span className="text-sm font-bold">{item.title}</span>
            </Card>
          ))}
        </div>
      </div>
      <Card className="mx-auto w-full max-w-xl">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-slate-950 dark:text-white">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
        </div>
        {children}
      </Card>
    </main>
  )
}
