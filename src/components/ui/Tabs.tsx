import { cn } from '@/lib/utils'

interface Tab {
  value: string
  label: string
  icon?: React.ReactNode
  badge?: number
}

export function Tabs({
  tabs,
  value,
  onChange,
}: {
  tabs: Tab[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="scrollbar-none flex gap-1 overflow-x-auto border-b border-[var(--color-border)]">
      {tabs.map((tab) => {
        const active = tab.value === value
        return (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={cn(
              'relative flex shrink-0 items-center gap-1.5 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors',
              active ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
            )}
          >
            {tab.icon}
            {tab.label}
            {tab.badge ? (
              <span className="ml-0.5 rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] leading-none">{tab.badge}</span>
            ) : null}
            {active && (
              <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[var(--color-accent)]" />
            )}
          </button>
        )
      })}
    </div>
  )
}
