import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LoadingSpinner } from './components/common/LoadingSpinner.jsx'
import { PublicLayout } from './components/layout/PublicLayout.jsx'
import { DashboardLayout } from './components/layout/DashboardLayout.jsx'
import { ProtectedRoute } from './routes/ProtectedRoute.jsx'



const LandingPage = lazy(() => import('./pages/public/LandingPage.jsx'))
const AboutPage = lazy(() => import('./pages/public/AboutPage.jsx'))
const FeaturesPage = lazy(() => import('./pages/public/FeaturesPage.jsx'))
const BlockchainPage = lazy(() => import('./pages/public/BlockchainPage.jsx'))
const FAQPage = lazy(() => import('./pages/public/FAQPage.jsx'))
const ContactPage = lazy(() => import('./pages/public/ContactPage.jsx'))
const LoginPage = lazy(() => import('./features/auth/LoginPage.jsx'))
const RegisterPage = lazy(() => import('./features/auth/RegisterPage.jsx'))
const ForgotPasswordPage = lazy(() => import('./features/auth/ForgotPasswordPage.jsx'))
const ResetPasswordPage = lazy(() => import('./features/auth/ResetPasswordPage.jsx'))
const OTPVerificationPage = lazy(() => import('./features/auth/OTPVerificationPage.jsx'))
const UnauthorizedPage = lazy(() => import('./pages/system/UnauthorizedPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/system/NotFoundPage.jsx'))

const AdminDashboard = lazy(() => import('./features/admin/AdminDashboard.jsx'))
const CandidateManagement = lazy(() => import('./features/admin/CandidateManagement.jsx'))
const ElectionManagement = lazy(() => import('./features/admin/ElectionManagement.jsx'))
const UserApprovalPage = lazy(() => import('./features/admin/UserApprovalPage.jsx'))
const AuditLogsPage = lazy(() => import('./features/admin/AuditLogsPage.jsx'))
const AdminTransactionsPage = lazy(() => import('./features/admin/AdminTransactionsPage.jsx'))
const AdminSettingsPage = lazy(() => import('./features/admin/AdminSettingsPage.jsx'))
const AdminProfilePage = lazy(() => import('./features/admin/AdminProfilePage.jsx'))

const VoterDashboard = lazy(() => import('./features/voter/VoterDashboard.jsx'))
const VoterProfilePage = lazy(() => import('./features/voter/VoterProfilePage.jsx'))
const ElectionPage = lazy(() => import('./features/voter/ElectionPage.jsx'))
const CandidateDetailsPage = lazy(() => import('./features/voter/CandidateDetailsPage.jsx'))
const VotingPage = lazy(() => import('./features/voter/VotingPage.jsx'))
const VoteSuccessPage = lazy(() => import('./features/voter/VoteSuccessPage.jsx'))
const VoteHistoryPage = lazy(() => import('./features/voter/VoteHistoryPage.jsx'))
const VoterTransactionPage = lazy(() => import('./features/voter/VoterTransactionPage.jsx'))
const VerifyVotePage = lazy(() => import('./features/voter/VerifyVotePage.jsx'))
const ResultsPage = lazy(() => import('./features/voter/ResultsPage.jsx'))
const VoterSettingsPage = lazy(() => import('./features/voter/VoterSettingsPage.jsx'))

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center">
              <LoadingSpinner label="Loading secure workspace" />
            </div>
          }
        >
          <Routes location={location}>
            <Route element={<PublicLayout />}>
              <Route index element={<LandingPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="features" element={<FeaturesPage />} />
              <Route path="blockchain" element={<BlockchainPage />} />
              <Route path="faq" element={<FAQPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="forgot-password" element={<ForgotPasswordPage />} />
              <Route path="reset-password" element={<ResetPasswordPage />} />
              <Route path="otp" element={<OTPVerificationPage />} />
            </Route>

            <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route element={<DashboardLayout role="admin" />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="candidates" element={<CandidateManagement />} />
                <Route path="elections" element={<ElectionManagement />} />
                <Route path="users" element={<UserApprovalPage />} />
                <Route path="audit-logs" element={<AuditLogsPage />} />
                <Route path="transactions" element={<AdminTransactionsPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
                <Route path="profile" element={<AdminProfilePage />} />
              </Route>
            </Route>

            <Route path="voter" element={<ProtectedRoute allowedRoles={['voter']} />}>
              <Route element={<DashboardLayout role="voter" />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<VoterDashboard />} />
                <Route path="profile" element={<VoterProfilePage />} />
                <Route path="elections" element={<ElectionPage />} />
                <Route path="candidates/:candidateId" element={<CandidateDetailsPage />} />
                <Route path="vote/:candidateId" element={<VotingPage />} />
                <Route path="vote-success" element={<VoteSuccessPage />} />
                <Route path="history" element={<VoteHistoryPage />} />
                <Route path="transaction/:transactionId" element={<VoterTransactionPage />} />
                <Route path="verify" element={<VerifyVotePage />} />
                <Route path="results" element={<ResultsPage />} />
                <Route path="settings" element={<VoterSettingsPage />} />
              </Route>
            </Route>

            <Route path="unauthorized" element={<UnauthorizedPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
       
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <div className="page-shell">
      <AnimatedRoutes />
    </div>
  )
}
