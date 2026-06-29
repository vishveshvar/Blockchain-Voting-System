import { motion } from 'framer-motion'
import { Blocks, Fingerprint, LockKeyhole, Vote } from 'lucide-react'

const nodes = [
  { icon: Fingerprint, label: 'Verify', x: '10%', y: '38%' },
  { icon: Vote, label: 'Vote', x: '38%', y: '16%' },
  { icon: LockKeyhole, label: 'Seal', x: '62%', y: '58%' },
  { icon: Blocks, label: 'Audit', x: '82%', y: '28%' },
]

export function BlockchainIllustration() {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-white/30 bg-secondary p-6 shadow-glow">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,.38),transparent_34%),radial-gradient(circle_at_80%_70%,rgba(20,184,166,.28),transparent_30%)]" />
      <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 500 360" aria-hidden="true">
        <path d="M70 165 C145 85 210 75 295 196 S410 82 452 115" fill="none" stroke="rgba(255,255,255,.42)" strokeWidth="2" strokeDasharray="8 10" />
        <path d="M105 185 C188 260 255 280 335 230 S410 205 450 272" fill="none" stroke="rgba(20,184,166,.45)" strokeWidth="2" strokeDasharray="5 9" />
      </svg>
      {nodes.map((node, index) => (
        <motion.div
          key={node.label}
          className="absolute flex h-24 w-24 flex-col items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white backdrop-blur-xl"
          style={{ left: node.x, top: node.y }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, delay: index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
        >
          <node.icon className="h-7 w-7 text-accent" />
          <span className="mt-2 text-xs font-bold uppercase tracking-widest">{node.label}</span>
        </motion.div>
      ))}
      <div className="absolute bottom-6 left-6 right-6 rounded-lg border border-white/20 bg-white/10 p-4 text-white backdrop-blur-xl">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">Live ledger</p>
        <p className="mt-2 break-all font-mono text-sm text-slate-200">0xe0f8d9c6b7a5240c8f67113a302964bc4252de8df81f4e7d5b0ec5ab48b7291a</p>
      </div>
    </div>
  )
}
