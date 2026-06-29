import { useContext } from 'react'
import { ElectionContext } from '../context/election-context.js'

export function useElection() {
  const context = useContext(ElectionContext)
  if (!context) throw new Error('useElection must be used within ElectionProvider')
  return context
}
