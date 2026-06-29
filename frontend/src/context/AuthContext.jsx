import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { authService } from '../services/authService.js'
import { AuthContext } from './auth-context.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const session = authService.getStoredSession()
    if (session) {
      setUser(session.user)
      setToken(session.token)
    }
    setLoading(false)
  }, [])

async function login(credentials) {
  try {
    const response = await authService.login(credentials);

    setUser(response.data.user);
    setToken(response.data.token);

    toast.success(`Welcome ${response.data.user.name}`);

    return response.data.user;
  } catch (error) {
    toast.error(error.message);
    throw error;
  }
}

  async function register(payload) {
    const response = await authService.register(payload)
    toast.success('Registration submitted for voter approval')
    return response.data
  }

  async function logout() {
    await authService.logout()
    setUser(null)
    setToken(null)
    toast.success('Signed out securely')
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      login,
      logout,
      register,
    }),
    [loading, token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
