import { useState } from 'react'
import { FileText, Eye, RefreshCw, UploadCloud } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/Common'
import { useToast } from '@/components/ui/Toast'

export function AlbumTab() {
  const toast = useToast()
  const [file] = useState({ name: 'ДП_1603_АЛЬБОМ.pdf', pages: 42, size: '31.4 МБ' })

  if (!file) {
    return (
      <EmptyState
        icon={<UploadCloud className="h-5 w-5" />}
        title="Дизайн-альбом не завантажено"
        description="Перетягніть PDF-файл сюди або оберіть його вручну"
        action={<Button variant="secondary" size="sm">Завантажити PDF</Button>}
      />
    )
  }

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--color-text)]">{file.name}</p>
              <p className="text-xs text-[var(--color-text-muted)]">{file.pages} сторінок · {file.size}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => toast('Відкриваємо перегляд…', 'info')}>
              <Eye className="h-4 w-4" /> Перегляд
            </Button>
            <Button variant="outline" size="sm" onClick={() => toast('Оберіть новий файл для заміни', 'info')}>
              <RefreshCw className="h-4 w-4" /> Замінити
            </Button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex aspect-[3/4] items-center justify-center rounded-lg border border-[var(--color-border)] bg-[#0D1420] text-[10px] text-[var(--color-text-dim)]"
            >
              стор. {i + 1}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
