import { AlertTriangle, AlertCircle, ShieldCheck } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { validationIssues } from '@/data/mockData'

export function ValidationTab() {
  const errors = validationIssues.filter((i) => i.severity === 'error')
  const warnings = validationIssues.filter((i) => i.severity === 'warning')

  if (validationIssues.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center gap-3 py-10">
          <ShieldCheck className="h-6 w-6 text-[var(--color-accent)]" />
          <div>
            <p className="text-sm font-medium text-[var(--color-text)]">Проблем не знайдено</p>
            <p className="text-xs text-[var(--color-text-muted)]">Всі дані проєкту пройшли перевірку</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div>
      <div className="mb-4 flex gap-3">
        <Badge tone="danger">{errors.length} помилки</Badge>
        <Badge tone="warning">{warnings.length} попередження</Badge>
      </div>
      <div className="space-y-2.5">
        {validationIssues.map((issue) => (
          <Card key={issue.id} className={issue.severity === 'error' ? 'border-red-500/25' : 'border-amber-500/25'}>
            <CardContent className="flex items-start gap-3 py-3.5">
              {issue.severity === 'error' ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              )}
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--color-text)]">{issue.type}</p>
                <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{issue.message}</p>
                <p className="mt-1 text-[11px] text-[var(--color-text-dim)]">{issue.location}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
