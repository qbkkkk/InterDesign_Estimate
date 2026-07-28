import { useState } from 'react'
import { Tags, Upload, Copy, Trash2, CheckCircle2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/Common'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { priceLists as initial } from '@/data/mockData'
import { formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/Toast'

export function PriceLists() {
  const [lists, setLists] = useState(initial)
  const toast = useToast()

  function activate(id: string) {
    setLists((ls) => ls.map((l) => ({ ...l, active: l.id === id })))
    toast('Прайс-лист активовано', 'success')
  }

  return (
    <div>
      <PageHeader
        title="Прайс-листи"
        description="Керуйте версіями прайс-листів для проєктів"
        actions={
          <Button variant="primary" size="sm" onClick={() => toast('Оберіть Excel-файл для імпорту', 'info')}>
            <Upload className="h-4 w-4" /> Імпорт Excel
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {lists.map((pl) => (
          <Card key={pl.id} className={pl.active ? 'border-[var(--color-accent)]/40' : undefined}>
            <CardContent>
              <div className="mb-3 flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <Tags className="h-5 w-5" />
                </div>
                {pl.active && <Badge tone="accent"><CheckCircle2 className="h-3 w-3" /> Активний</Badge>}
              </div>
              <p className="text-sm font-semibold text-[var(--color-text)]">{pl.name}</p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">{pl.description}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[var(--color-text-dim)]">
                <span>Версія {pl.version}</span>
                <span>{formatDate(pl.date)}</span>
                <span>{pl.itemCount} позицій</span>
              </div>
              <div className="mt-4 flex gap-2">
                {!pl.active && (
                  <Button variant="secondary" size="sm" className="flex-1" onClick={() => activate(pl.id)}>
                    Активувати
                  </Button>
                )}
                <Button variant="ghost" size="icon" onClick={() => toast('Прайс-лист дубльовано', 'info')}>
                  <Copy className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setLists((ls) => ls.filter((l) => l.id !== pl.id))}>
                  <Trash2 className="h-4 w-4 text-[var(--color-danger)]" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
