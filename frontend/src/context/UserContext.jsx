import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { userService } from '../services/userService.js'
import { UserContext } from './user-context.js'

export function UserProvider({ children }) {
  const [voters, setVoters] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    userService.getVoters().then((response) => {
      setVoters(response.data)
      setLoading(false)
    })
  }, [])

  async function updateVoterStatus(id, status) {
    const response = status === 'approved' ? await userService.approveVoter(id) : await userService.rejectVoter(id)
    setVoters((items) => items.map((voter) => (voter.id === id ? { ...voter, status: response.data.status } : voter)))
    toast.success(`Voter ${response.data.status}`)
  }

  const value = useMemo(() => ({ voters, loading, updateVoterStatus }), [loading, voters])

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}
