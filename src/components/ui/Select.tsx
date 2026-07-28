import { type SelectHTMLAttributes, forwardRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          'h-9.5 w-full appearance-none rounded-lg border border-[var(--color-border)] bg-[#0D1420] px-3 pr-9 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)]/60 focus:ring-2 focus:ring-[var(--color-accent)]/15',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-text-dim)]" />
    </div>
  ),
)
Select.displayName = 'Select'
