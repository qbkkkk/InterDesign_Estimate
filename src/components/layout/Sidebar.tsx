import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderKanban,
  Calculator,
  Tags,
  Truck,
  Factory,
  Database,
  Settings,
  Boxes,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const nav = [
  { to: '/', label: 'Дашборд', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Проєкти', icon: FolderKanban },
  { to: '/estimates', label: 'Кошториси', icon: Calculator },
  { to: '/price-lists', label: 'Прайс-листи', icon: Tags },
  { to: '/suppliers', label: 'Постачальники', icon: Truck },
  { to: '/manufacturers', label: 'Виробники', icon: Factory },
  { to: '/reference', label: 'Довідники', icon: Database },
  { to: '/settings', label: 'Налаштування', icon: Settings },
]

export function Sidebar() {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent)]/15 text-[var(--color-accent)]">
          <Boxes className="h-4.5 w-4.5" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight text-[var(--color-text)]">InterDesign</p>
          <p className="text-[11px] leading-tight text-[var(--color-text-dim)]">Estimate</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
                  : 'text-[var(--color-text-muted)] hover:bg-white/5 hover:text-[var(--color-text)]',
              )
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-[var(--color-border)] p-3">
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-[var(--color-text)]">
            МК
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-[var(--color-text)]">Max</p>
            <p className="truncate text-[11px] text-[var(--color-text-dim)]">Архітектор</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
