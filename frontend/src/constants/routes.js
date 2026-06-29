import {
  BarChart3,
  Blocks,
  CheckSquare,
  ClipboardList,
  FileClock,
  History,
  Home,
  LockKeyhole,
  Settings,
  ShieldCheck,
  UserCheck,
  UserCircle,
  Users,
  Vote,
} from 'lucide-react'

export const publicNavItems = [
  { label: 'About', path: '/about' },
  { label: 'Features', path: '/features' },
  { label: 'Blockchain', path: '/blockchain' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
]

export const adminNavItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: Home },
  { label: 'Candidates', path: '/admin/candidates', icon: Users },
  { label: 'Elections', path: '/admin/elections', icon: Vote },
  { label: 'Users', path: '/admin/users', icon: UserCheck },
  { label: 'Audit Logs', path: '/admin/audit-logs', icon: FileClock },
  { label: 'Transactions', path: '/admin/transactions', icon: Blocks },
  { label: 'Profile', path: '/admin/profile', icon: UserCircle },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
]

export const voterNavItems = [
  { label: 'Dashboard', path: '/voter/dashboard', icon: Home },
  { label: 'Elections', path: '/voter/elections', icon: Vote },
  { label: 'Results', path: '/voter/results', icon: BarChart3 },
  { label: 'Vote History', path: '/voter/history', icon: History },
  { label: 'Verify Vote', path: '/voter/verify', icon: ShieldCheck },
  { label: 'Profile', path: '/voter/profile', icon: UserCircle },
  { label: 'Settings', path: '/voter/settings', icon: Settings },
]

export const authHighlights = [
  { title: 'Encrypted Identity', icon: LockKeyhole },
  { title: 'Immutable Vote Receipt', icon: ClipboardList },
  { title: 'Instant Eligibility Check', icon: CheckSquare },
]
