import { ArrowRight, BarChart3, CheckCircle2, Fingerprint, LockKeyhole, ShieldCheck, Vote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Accordion } from '../../components/common/Accordion.jsx'
import { Button } from '../../components/common/Button.jsx'
import { Card } from '../../components/common/Card.jsx'
import { StatsCard } from '../../components/common/StatsCard.jsx'
import { Timeline } from '../../components/common/Timeline.jsx'
import { BlockchainIllustration } from '../../components/domain/BlockchainIllustration.jsx'
import { faqs, testimonials } from '../../data/mockData.js'

const steps = [
  { title: 'Verify voter identity', description: 'Eligibility is checked against approved voter records and bound to a wallet session.' },
  { title: 'Cast an encrypted vote', description: 'The interface submits a private vote commitment without exposing the voter choice.' },
  { title: 'Anchor receipt on-chain', description: 'A transaction hash is issued so voters can verify inclusion independently.' },
  { title: 'Publish auditable results', description: 'Tallies reconcile candidate totals with immutable blockchain confirmations.' },
]

const featureCards = [
  { title: 'Tamper-resistant ledger', icon: ShieldCheck, text: 'Every critical election event is anchored to a verifiable blockchain transaction.' },
  { title: 'Private voter flow', icon: LockKeyhole, text: 'Identity, ballot status, and vote receipts are separated for privacy-first verification.' },
  { title: 'Real-time operations', icon: BarChart3, text: 'Election teams monitor turnout, approvals, transactions, and audit activity from one console.' },
]

export default function LandingPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary dark:border-blue-900 dark:bg-blue-950/40">Secure Decentralized Blockchain Voting Platform</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-normal text-slate-950 dark:text-white md:text-6xl">BlockVote</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">A production-ready election interface for identity verification, encrypted voting, immutable receipts, transparent results, and administrator-grade election oversight.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register"><Button size="lg" icon={Vote}>Start voter registration</Button></Link>
              <Link to="/login"><Button size="lg" variant="outline" icon={ArrowRight}>Open election portal</Button></Link>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              <StatsCard label="Audited votes" value="132,924" icon={CheckCircle2} tone="green" />
              <StatsCard label="Identity checks" value="99.8%" icon={Fingerprint} tone="teal" />
              <StatsCard label="Finality" value="2.4s" icon={ShieldCheck} tone="blue" />
            </div>
          </div>
          <BlockchainIllustration />
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Core capabilities</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-950 dark:text-white">Built for trust, speed, and operational control</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featureCards.map((feature) => (
              <Card key={feature.title}>
                <feature.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{feature.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">How voting works</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-950 dark:text-white">A verifiable journey from voter approval to final tally</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">BlockVote models the complete workflow today with clean fake APIs, so real backend endpoints can be swapped in behind the same service contracts.</p>
          </div>
          <Timeline items={steps} />
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name}>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">"{item.quote}"</p>
                <p className="mt-4 font-bold">{item.name}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center text-3xl font-extrabold text-slate-950 dark:text-white">Frequently asked questions</h2>
          <Accordion items={faqs.slice(0, 3)} />
        </div>
      </section>
    </main>
  )
}
