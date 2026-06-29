import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { AppProviders } from './context/AppProviders.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProviders>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            className:
              'dark:!bg-slate-900 dark:!text-slate-100 dark:!border dark:!border-slate-800',
          }}
        />
      </AppProviders>
    </BrowserRouter>
  </StrictMode>,
)
