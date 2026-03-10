import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'
import AppLayout from './components/layout/AppLayout'
import ThemeToggle from './components/theme/ThemeToggle'
import { getPreferredTheme, setTheme, type ThemeMode } from './lib/theme'
import BreakpointsPage from './pages/BreakpointsPage'
import ComponentsPage from './pages/ComponentsPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ShowcasePage from './pages/ShowcasePage'

export default function App() {
  const [theme, setThemeState] = useState<ThemeMode>(() => getPreferredTheme())

  useEffect(() => {
    setTheme(theme)
  }, [theme])

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <AppLayout
              rightSlot={
                <ThemeToggle
                  mode={theme}
                  onToggle={() => setThemeState((m) => (m === 'dark' ? 'light' : 'dark'))}
                />
              }
            />
          }
        >
          <Route index element={<HomePage />} />
          <Route path="/breakpoints" element={<BreakpointsPage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
