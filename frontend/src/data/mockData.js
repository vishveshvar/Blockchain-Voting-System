export const currentUser = {
  id: 'usr_admin_001',
  name: 'Aarav Mehta',
  email: 'admin@blockvote.io',
  role: 'admin',
  walletAddress: '0x8a7f3cE240b4F1E5a9A38dB74a87Cc9Df0B1e245',
  verified: true,
  constituency: 'North District',
  avatar: 'AM',
}

export const voters = [
  { id: 'vtr_101', name: 'Maya Kapoor', email: 'maya@example.com', status: 'approved', wallet: '0x5c8b0a1E2F4D9A6B7C8e901234567890ABcDef12', constituency: 'North District', joinedAt: '2026-05-20T08:40:00Z' },
  { id: 'vtr_102', name: 'Rohan Singh', email: 'rohan@example.com', status: 'pending', wallet: '0x76a8D2c9E4F11b3A0D9C6b3eA22198aCc44E102a', constituency: 'East District', joinedAt: '2026-06-16T11:22:00Z' },
  { id: 'vtr_103', name: 'Nisha Rao', email: 'nisha@example.com', status: 'rejected', wallet: '0x93A0d7FbDd17A400A02f56d2B43E4cB5B21099A4', constituency: 'West District', joinedAt: '2026-06-12T14:10:00Z' },
  { id: 'vtr_104', name: 'Kabir Jain', email: 'kabir@example.com', status: 'pending', wallet: '0x33F95c8ed89F7820c21e85A9C813D4EaC66Ae981', constituency: 'South District', joinedAt: '2026-06-19T09:14:00Z' },
]

export const candidates = [
  {
    id: 'cand_001',
    name: 'Dr. Ananya Verma',
    party: 'Civic Progress Alliance',
    partyLogo: 'CPA',
    photo: 'AV',
    description: 'Public health expert focused on digital governance, transparent budgets, and resilient city services.',
    manifesto: ['Open audit dashboards', 'Smart health clinics', 'Participatory budgeting'],
    votes: 42852,
    color: '#2563EB',
    region: 'North District',
  },
  {
    id: 'cand_002',
    name: 'Marcus Chen',
    party: 'People First Coalition',
    partyLogo: 'PFC',
    photo: 'MC',
    description: 'Infrastructure reform advocate with a plan for clean transit, affordable housing, and open procurement.',
    manifesto: ['Clean mobility fund', 'Housing transparency ledger', 'Local jobs guarantee'],
    votes: 39240,
    color: '#14B8A6',
    region: 'North District',
  },
  {
    id: 'cand_003',
    name: 'Priya Shah',
    party: 'Digital Democracy Forum',
    partyLogo: 'DDF',
    photo: 'PS',
    description: 'Civic technologist campaigning for inclusive education, open data, and privacy-first public systems.',
    manifesto: ['Universal broadband', 'Privacy bill of rights', 'Open education grants'],
    votes: 28642,
    color: '#F59E0B',
    region: 'North District',
  },
  {
    id: 'cand_004',
    name: 'Elias Morgan',
    party: 'Green Future League',
    partyLogo: 'GFL',
    photo: 'EM',
    description: 'Climate policy specialist building a transition plan around energy resilience and local farming.',
    manifesto: ['Community solar', 'Climate response hubs', 'Water security index'],
    votes: 22190,
    color: '#22C55E',
    region: 'North District',
  },
]

export const elections = [
  {
    id: 'el_2026_city',
    title: '2026 City Council General Election',
    status: 'active',
    startsAt: '2026-06-20T03:30:00Z',
    endsAt: '2026-06-30T18:30:00Z',
    eligibleVoters: 128400,
    totalVotes: 132924,
    turnout: 64,
    blockchainNetwork: 'Polygon zkEVM Testnet',
    candidates: ['cand_001', 'cand_002', 'cand_003', 'cand_004'],
  },
  {
    id: 'el_2026_budget',
    title: 'Participatory Budget Referendum',
    status: 'scheduled',
    startsAt: '2026-07-08T03:30:00Z',
    endsAt: '2026-07-12T18:30:00Z',
    eligibleVoters: 92800,
    totalVotes: 0,
    turnout: 0,
    blockchainNetwork: 'Ethereum Sepolia',
    candidates: [],
  },
  {
    id: 'el_2025_school',
    title: 'School Board Representative Election',
    status: 'ended',
    startsAt: '2025-11-02T03:30:00Z',
    endsAt: '2025-11-07T18:30:00Z',
    eligibleVoters: 76420,
    totalVotes: 51902,
    turnout: 68,
    blockchainNetwork: 'Polygon zkEVM Testnet',
    candidates: ['cand_001', 'cand_003'],
  },
]

export const transactions = [
  { id: 'tx_001', hash: '0xe0f8d9c6b7a5240c8f67113a302964bc4252de8df81f4e7d5b0ec5ab48b7291a', voterId: 'vtr_101', block: 1839401, status: 'confirmed', gas: '0.0019 MATIC', timestamp: '2026-06-25T08:05:00Z', action: 'Vote Cast' },
  { id: 'tx_002', hash: '0xa84f3c6d291cb0f028b7450e4a61d19f1e2f248a217be88c0ed33f3f29a90c42', voterId: 'vtr_102', block: 1839388, status: 'confirmed', gas: '0.0017 MATIC', timestamp: '2026-06-25T07:52:00Z', action: 'Eligibility Minted' },
  { id: 'tx_003', hash: '0xb37bc40e472fa661dc8729502bb9f3d141c83b811f49e2c5ea4020fc5cd2ee7f', voterId: 'vtr_104', block: 1839311, status: 'pending', gas: '0.0018 MATIC', timestamp: '2026-06-25T07:12:00Z', action: 'Identity Verification' },
  { id: 'tx_004', hash: '0xcf12a61d7aa203922fbc09927519db8bd2c98a1269c9750f60d113c335d102a7', voterId: 'vtr_101', block: 1839250, status: 'confirmed', gas: '0.0021 MATIC', timestamp: '2026-06-24T18:43:00Z', action: 'Receipt Anchored' },
]

export const auditLogs = [
  { id: 'log_001', actor: 'Election Commission Admin', event: 'Updated active election schedule', severity: 'medium', timestamp: '2026-06-25T08:30:00Z' },
  { id: 'log_002', actor: 'Aarav Mehta', event: 'Approved voter Maya Kapoor', severity: 'low', timestamp: '2026-06-25T07:55:00Z' },
  { id: 'log_003', actor: 'System Oracle', event: 'Published block confirmation checkpoint', severity: 'low', timestamp: '2026-06-25T07:35:00Z' },
  { id: 'log_004', actor: 'Risk Engine', event: 'Rejected duplicate KYC submission', severity: 'high', timestamp: '2026-06-24T22:18:00Z' },
]

export const voteHistory = [
  { id: 'vh_001', election: '2026 City Council General Election', candidate: 'Dr. Ananya Verma', timestamp: '2026-06-25T08:05:00Z', transactionId: 'tx_001', receipt: 'BV-2026-9FD2-118A' },
  { id: 'vh_002', election: 'School Board Representative Election', candidate: 'Priya Shah', timestamp: '2025-11-05T10:28:00Z', transactionId: 'tx_004', receipt: 'BV-2025-77DA-43C1' },
]

export const testimonials = [
  { name: 'Leena S.', role: 'Election Observer', quote: 'BlockVote makes the chain of custody visible without exposing voter identity.' },
  { name: 'Omar R.', role: 'Civic Tech Lead', quote: 'The dashboard gives administrators the operational clarity needed during live elections.' },
  { name: 'Tara V.', role: 'First-time Voter', quote: 'The vote receipt made verification feel simple, private, and trustworthy.' },
]

export const faqs = [
  { question: 'Can a voter cast multiple votes?', answer: 'No. Each verified identity receives one cryptographic eligibility token for a specific election.' },
  { question: 'Is the vote public on-chain?', answer: 'No. The platform stores anonymized commitments and transaction receipts, not personal vote choices.' },
  { question: 'Can administrators change results?', answer: 'No. Administrative actions are logged, and final tallies are reconciled against immutable blockchain transactions.' },
  { question: 'How will backend integration work?', answer: 'The frontend uses a service layer today. Replace the fake API functions with real endpoints without changing page logic.' },
]
