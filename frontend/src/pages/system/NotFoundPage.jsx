import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button.jsx'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">404</p>
        <h1 className="mt-3 text-3xl font-extrabold">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">The route you opened is not part of the current election workspace.</p>
        <Link to="/" className="mt-6 inline-block"><Button>Return home</Button></Link>
      </div>
    </main>
  )
}
