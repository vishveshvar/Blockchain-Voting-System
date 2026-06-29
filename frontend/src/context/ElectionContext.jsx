import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { candidateService } from '../services/candidateService.js'
import { electionService } from '../services/electionService.js'
import { ElectionContext } from './election-context.js'

export function ElectionProvider({ children }) {
  const [elections, setElections] = useState([])
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadElectionWorkspace() {
      const [electionResponse, candidateResponse] = await Promise.all([
        electionService.getElections(),
        candidateService.getCandidates(),
      ])
      setElections(electionResponse.data)
      setCandidates(candidateResponse.data)
      setLoading(false)
    }

    loadElectionWorkspace()
  }, [])

  async function addCandidate(payload) {
    const response = await candidateService.addCandidate(payload)
    setCandidates((items) => [response.data, ...items])
    toast.success('Candidate added')
  }

  async function updateCandidate(id, payload) {
    const response = await candidateService.updateCandidate(id, payload)
    setCandidates((items) => items.map((candidate) => (candidate.id === id ? response.data : candidate)))
    toast.success('Candidate updated')
  }

  async function deleteCandidate(id) {
    await candidateService.deleteCandidate(id)
    setCandidates((items) => items.filter((candidate) => candidate.id !== id))
    toast.success('Candidate deleted')
  }

  async function createElection(payload) {
    const response = await electionService.createElection(payload)
    setElections((items) => [response.data, ...items])
    toast.success('Election scheduled')
  }

  const activeElection = elections.find((election) => election.status === 'active')

  const value = useMemo(
    () => ({
      loading,
      elections,
      candidates,
      activeElection,
      addCandidate,
      updateCandidate,
      deleteCandidate,
      createElection,
    }),
    [activeElection, candidates, elections, loading],
  )

  return <ElectionContext.Provider value={value}>{children}</ElectionContext.Provider>
}
