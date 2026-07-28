import { useNavigate } from 'react-router-dom'
import { Calculator } from 'lucide-react'
import { PageHeader, EmptyState } from '@/components/ui/Common'
import { Badge, statusTone } from '@/components/ui/Badge'
import { projects } from '@/data/mockData'
import { formatCurrency, formatDate } from '@/lib/utils'

export function Estimates() {
  const navigate = useNavigate()
  const withEstimates = projects

  return (
    <div>
      <PageHeader title="Кошториси" description="Кошториси по всіх проєктах компанії" />

      {withEstimates.length === 0 ? (
        <EmptyState icon={<Calculator className="h-5 w-5" />} title="Кошторисів ще немає" />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-white/[0.02] text-left text-xs text-[var(--color-text-muted)]">
                <th className="px-4 py-3 font-medium">Проєкт</th>
                <th className="px-4 py-3 font-medium">ЖК</th>
                <th className="px-4 py-3 font-medium">Статус</th>
                <th className="px-4 py-3 font-medium">Прайс-лист</th>
                <th className="px-4 py-3 font-medium">Дата</th>
                <th className="px-4 py-3 text-right font-medium">Сума</th>
              </tr>
            </thead>
            <tbody>
              {withEstimates.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => navigate(`/projects/${p.id}`)}
                  className="cursor-pointer border-b border-[var(--color-border)] last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="px-4 py-3 font-medium text-[var(--color-text)]">{p.name}</td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{p.residentialComplex}</td>
                  <td className="px-4 py-3"><Badge tone={statusTone(p.status)}>{p.status}</Badge></td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{p.priceList}</td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{formatDate(p.createdAt)}</td>
                  <td className="px-4 py-3 text-right font-medium text-[var(--color-text)]">
                    {p.estimateTotal ? formatCurrency(p.estimateTotal) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
