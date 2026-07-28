import { FileSpreadsheet, FileText, Boxes, Sofa, Truck, Download } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

const reports = [
  { key: 'estimate-xlsx', label: 'Кошторис (Excel)', icon: FileSpreadsheet, tone: 'text-emerald-400 bg-emerald-500/10' },
  { key: 'estimate-pdf', label: 'Кошторис (PDF)', icon: FileText, tone: 'text-red-400 bg-red-500/10' },
  { key: 'materials', label: 'Список матеріалів', icon: Boxes, tone: 'text-blue-400 bg-blue-500/10' },
  { key: 'furniture', label: 'Список меблів', icon: Sofa, tone: 'text-violet-400 bg-violet-500/10' },
  { key: 'purchasing', label: 'Список закупівлі', icon: Truck, tone: 'text-amber-400 bg-amber-500/10' },
]

export function ReportsTab() {
  const toast = useToast()
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {reports.map((r) => (
        <Card key={r.key}>
          <CardContent className="flex flex-col gap-4">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${r.tone}`}>
              <r.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--color-text)]">{r.label}</p>
              <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">Сформувати актуальний файл звіту</p>
            </div>
            <Button variant="secondary" size="sm" className="w-full" onClick={() => toast(`Формуємо звіт: ${r.label}`, 'info')}>
              <Download className="h-4 w-4" /> Сформувати
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
