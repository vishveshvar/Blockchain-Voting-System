import { ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button.jsx'

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <ShieldAlert className="mx-auto h-12 w-12 text-danger" />
        <h1 className="mt-4 text-3xl font-extrabold">Access restricted</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Your current account role cannot access this secure workspace.</p>
        <Link to="/login" className="mt-6 inline-block"><Button>Switch account</Button></Link>
      </div>
    </main>
  )
}
