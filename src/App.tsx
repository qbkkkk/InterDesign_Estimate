import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'
import { ToastProvider } from '@/components/ui/Toast'
import { CreateProjectModal } from '@/components/projects/CreateProjectModal'
import { Dashboard } from '@/pages/Dashboard'
import { Projects } from '@/pages/Projects'
import { ProjectDetail } from '@/pages/ProjectDetail'
import { Estimates } from '@/pages/Estimates'
import { PriceLists } from '@/pages/PriceLists'
import { Suppliers } from '@/pages/Suppliers'
import { Manufacturers } from '@/pages/Manufacturers'
import { ReferenceData } from '@/pages/ReferenceData'
import { Settings } from '@/pages/Settings'

function AnimatedPage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function AppRoutes({ onCreateProject }: { onCreateProject: () => void }) {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AnimatedPage><Dashboard onCreateProject={onCreateProject} /></AnimatedPage>} />
        <Route path="/projects" element={<AnimatedPage><Projects onCreateProject={onCreateProject} /></AnimatedPage>} />
        <Route path="/projects/:id" element={<AnimatedPage><ProjectDetail /></AnimatedPage>} />
        <Route path="/estimates" element={<AnimatedPage><Estimates /></AnimatedPage>} />
        <Route path="/price-lists" element={<AnimatedPage><PriceLists /></AnimatedPage>} />
        <Route path="/suppliers" element={<AnimatedPage><Suppliers /></AnimatedPage>} />
        <Route path="/manufacturers" element={<AnimatedPage><Manufacturers /></AnimatedPage>} />
        <Route path="/reference" element={<AnimatedPage><ReferenceData /></AnimatedPage>} />
        <Route path="/settings" element={<AnimatedPage><Settings /></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <ToastProvider>
      <div className="flex h-screen overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Topbar onCreateProject={() => setCreateOpen(true)} />
          <main className="flex-1 overflow-y-auto p-6">
            <AppRoutes onCreateProject={() => setCreateOpen(true)} />
          </main>
        </div>
      </div>
      <CreateProjectModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </ToastProvider>
  )
}

export default App
