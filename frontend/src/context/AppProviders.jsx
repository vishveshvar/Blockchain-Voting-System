import { AuthProvider } from './AuthContext.jsx'
import { ElectionProvider } from './ElectionContext.jsx'
import { ThemeProvider } from './ThemeContext.jsx'
import { UserProvider } from './UserContext.jsx'

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ElectionProvider>
          <UserProvider>{children}</UserProvider>
        </ElectionProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
