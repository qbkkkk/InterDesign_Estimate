import { Bell, Plus } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useNavigate } from 'react-router-dom'

export function Topbar({ onCreateProject }: { onCreateProject: () => void }) {
  const navigate = useNavigate()
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)]/80 px-6 backdrop-blur">
      <div />
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => navigate('/projects')}>
          <Bell className="h-4 w-4" />
        </Button>
        <Button variant="primary" size="sm" onClick={onCreateProject}>
          <Plus className="h-4 w-4" />
          Створити проєкт
        </Button>
      </div>
    </header>
  )
}
