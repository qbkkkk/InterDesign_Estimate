import { Calculator, FileDown, FileSpreadsheet } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { estimateRows } from '@/data/mockData'
import { formatCurrency } from '@/lib/utils'
import { useToast } from '@/components/ui/Toast'

export function EstimateTab() {
  const toast = useToast()
  const materialsTotal = estimateRows.reduce((s, r) => s + r.quantity * r.price * 0.6, 0)
  const labourTotal = estimateRows.reduce((s, r) => s + r.quantity * r.price * 0.4, 0)
  const grandTotal = materialsTotal + labourTotal

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => toast('Кошторис перераховано', 'success')}>
            <Calculator className="h-4 w-4" /> Розрахувати
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => toast('Експорт у Excel розпочато', 'info')}>
            <FileSpreadsheet className="h-4 w-4" /> Excel
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast('Експорт у PDF розпочато', 'info')}>
            <FileDown className="h-4 w-4" /> PDF
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-white/[0.02] text-left text-xs text-[var(--color-text-muted)]">
              <th className="px-4 py-3 font-medium">Робота</th>
              <th className="px-4 py-3 font-medium">Матеріал</th>
              <th className="px-4 py-3 text-right font-medium">Кількість</th>
              <th className="px-4 py-3 font-medium">Од.</th>
              <th className="px-4 py-3 text-right font-medium">Ціна</th>
              <th className="px-4 py-3 text-right font-medium">Всього</th>
            </tr>
          </thead>
          <tbody>
            {estimateRows.map((r) => (
              <tr key={r.id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-white/[0.02]">
                <td className="px-4 py-2.5 text-[var(--color-text)]">{r.work}</td>
                <td className="px-4 py-2.5 text-[var(--color-text-muted)]">{r.material}</td>
                <td className="px-4 py-2.5 text-right text-[var(--color-text)]">{r.quantity}</td>
                <td className="px-4 py-2.5 text-[var(--color-text-muted)]">{r.unit}</td>
                <td className="px-4 py-2.5 text-right text-[var(--color-text)]">{formatCurrency(r.price)}</td>
                <td className="px-4 py-2.5 text-right font-medium text-[var(--color-text)]">{formatCurrency(r.quantity * r.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent>
            <p className="text-xs text-[var(--color-text-muted)]">Матеріали</p>
            <p className="mt-1.5 text-xl font-semibold text-[var(--color-text)]">{formatCurrency(materialsTotal)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-xs text-[var(--color-text-muted)]">Роботи</p>
            <p className="mt-1.5 text-xl font-semibold text-[var(--color-text)]">{formatCurrency(labourTotal)}</p>
          </CardContent>
        </Card>
        <Card className="border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5">
          <CardContent>
            <p className="text-xs text-[var(--color-text-muted)]">Загальна сума</p>
            <p className="mt-1.5 text-xl font-semibold text-[var(--color-accent)]">{formatCurrency(grandTotal)}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
