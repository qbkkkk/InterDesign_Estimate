import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MoreVertical, MapPin, Ruler, Paperclip, Copy, Archive, Trash2, FolderOpen } from 'lucide-react'
import type { Project } from '@/types'
import { Badge, statusTone } from '@/components/ui/Badge'
import { formatCurrency, formatDate, cn } from '@/lib/utils'
import { useToast } from '@/components/ui/Toast'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const navigate = useNavigate()
  const toast = useToast()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
      className="group relative flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-white/15"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--color-text)]">{project.name}</p>
          <p className="mt-1 flex items-center gap-1 truncate text-xs text-[var(--color-text-muted)]">
            <MapPin className="h-3 w-3 shrink-0" /> {project.residentialComplex}
          </p>
        </div>
        <div className="relative shrink-0">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-lg p-1.5 text-[var(--color-text-dim)] hover:bg-white/5 hover:text-[var(--color-text)]"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          {menuOpen && (
            <div
              onMouseLeave={() => setMenuOpen(false)}
              className="absolute right-0 top-9 z-10 w-40 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[#0F1826] py-1 shadow-2xl"
            >
              <MenuItem icon={<FolderOpen className="h-3.5 w-3.5" />} label="Відкрити" onClick={() => navigate(`/projects/${project.id}`)} />
              <MenuItem icon={<Copy className="h-3.5 w-3.5" />} label="Дублювати" onClick={() => { toast('Проєкт дубльовано', 'info'); setMenuOpen(false) }} />
              <MenuItem icon={<Archive className="h-3.5 w-3.5" />} label="Архівувати" onClick={() => { toast('Проєкт архівовано', 'warning'); setMenuOpen(false) }} />
              <MenuItem icon={<Trash2 className="h-3.5 w-3.5" />} label="Видалити" danger onClick={() => { toast('Проєкт видалено', 'warning'); setMenuOpen(false) }} />
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <Badge tone={statusTone(project.status)}>{project.status}</Badge>
        <Badge>{project.objectType}</Badge>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div>
          <p className="text-[var(--color-text-dim)]">Клієнт</p>
          <p className="mt-0.5 truncate font-medium text-[var(--color-text)]">{project.client}</p>
        </div>
        <div>
          <p className="text-[var(--color-text-dim)]">Дизайнер</p>
          <p className="mt-0.5 truncate font-medium text-[var(--color-text)]">{project.designer}</p>
        </div>
        <div className="flex items-center gap-1">
          <Ruler className="h-3 w-3 text-[var(--color-text-dim)]" />
          <span className="text-[var(--color-text-muted)]">{project.area} м²</span>
        </div>
        <div className="flex items-center gap-1">
          <Paperclip className="h-3 w-3 text-[var(--color-text-dim)]" />
          <span className="text-[var(--color-text-muted)]">{project.filesUploaded} файли</span>
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between border-t border-[var(--color-border)] pt-3">
        <div>
          <p className="text-[10px] uppercase tracking-wide text-[var(--color-text-dim)]">Кошторис</p>
          <p className={cn('text-sm font-semibold', project.estimateTotal ? 'text-[var(--color-text)]' : 'text-[var(--color-text-dim)]')}>
            {project.estimateTotal ? formatCurrency(project.estimateTotal) : '—'}
          </p>
        </div>
        <p className="text-[11px] text-[var(--color-text-dim)]">{formatDate(project.createdAt)}</p>
      </div>

      <button
        onClick={() => navigate(`/projects/${project.id}`)}
        className="mt-4 w-full rounded-lg bg-white/5 py-2 text-xs font-medium text-[var(--color-text)] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[var(--color-accent)]/15 hover:text-[var(--color-accent)]"
      >
        Відкрити проєкт
      </button>
    </motion.div>
  )
}

function MenuItem({
  icon,
  label,
  onClick,
  danger,
}: {
  icon: React.ReactNode
  label: string
  onClick: () => void
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors hover:bg-white/5',
        danger ? 'text-[var(--color-danger)]' : 'text-[var(--color-text)]',
      )}
    >
      {icon}
      {label}
    </button>
  )
}
