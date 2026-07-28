import type { Project } from '@/types'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge, statusTone } from '@/components/ui/Badge'
import { formatCurrency, formatDate } from '@/lib/utils'
import { User, Phone, MapPin, Ruler, Hammer, PenTool, Tag, Calendar } from 'lucide-react'

export function OverviewTab({ project }: { project: Project }) {
  const rows = [
    { icon: User, label: 'Клієнт', value: project.client },
    { icon: Phone, label: 'Телефон', value: project.clientPhone },
    { icon: MapPin, label: 'Житловий комплекс', value: project.residentialComplex },
    { icon: PenTool, label: 'Дизайнер', value: project.designer },
    { icon: Hammer, label: 'Виконроб', value: project.constructor },
    { icon: Ruler, label: 'Площа', value: `${project.area} м²` },
    { icon: Tag, label: 'Прайс-лист', value: project.priceList },
    { icon: Calendar, label: 'Дата створення', value: formatDate(project.createdAt) },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <Card className="xl:col-span-2">
        <CardContent>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold">Інформація про проєкт</p>
            <div className="flex gap-1.5">
              <Badge tone={statusTone(project.status)}>{project.status}</Badge>
              <Badge>{project.objectType}</Badge>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            {rows.map((r) => (
              <div key={r.label} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-[var(--color-text-muted)]">
                  <r.icon className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--color-text-dim)]">{r.label}</p>
                  <p className="truncate text-sm font-medium text-[var(--color-text)]">{r.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <p className="mb-4 text-sm font-semibold">Кошторис</p>
          <p className="text-3xl font-semibold text-[var(--color-accent)]">
            {project.estimateTotal ? formatCurrency(project.estimateTotal) : '—'}
          </p>
          <p className="mt-1 text-xs text-[var(--color-text-muted)]">Поточна сума кошторису</p>
          <div className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">Файлів завантажено</span>
              <span className="font-medium text-[var(--color-text)]">{project.filesUploaded}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">Тип об'єкта</span>
              <span className="font-medium text-[var(--color-text)]">{project.objectType}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
