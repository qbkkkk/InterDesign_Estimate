import { Truck, ExternalLink } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { suppliers } from '@/data/mockData'
import { formatCurrency } from '@/lib/utils'

const groups = [
  { supplier: suppliers[3], products: ['Leoceramika Grafito 60x60', 'Плитка мозаїчна Grafito'], quantity: '34 м²', cost: 49300 },
  { supplier: suppliers[9], products: ['Atmolight Orbit', 'Atmolight Line 40'], quantity: '12 шт', cost: 25200 },
  { supplier: suppliers[11], products: ['Tikkurila Joker', 'Tikkurila Luja'], quantity: '210 м² (2 шари)', cost: 71400 },
  { supplier: suppliers[15], products: ['Miraggio Bocca змішувач', 'Miraggio ванна литий мармур'], quantity: '3 компл', cost: 56700 },
]

export function PurchasingTab() {
  return (
    <div className="space-y-3">
      {groups.map((g) => (
        <Card key={g.supplier.id}>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                <Truck className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-text)]">
                  {g.supplier.brand ?? g.supplier.company}
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-[var(--color-text-dim)] hover:text-[var(--color-accent)]">
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">{g.products.join(' · ')}</p>
                <p className="mt-0.5 text-[11px] text-[var(--color-text-dim)]">{g.supplier.contactPerson ?? g.supplier.city} · {g.supplier.phone}</p>
              </div>
            </div>
            <div className="flex shrink-0 gap-6 sm:text-right">
              <div>
                <p className="text-[11px] text-[var(--color-text-dim)]">Кількість</p>
                <p className="text-sm font-medium text-[var(--color-text)]">{g.quantity}</p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--color-text-dim)]">Орієнтовна вартість</p>
                <p className="text-sm font-semibold text-[var(--color-text)]">{formatCurrency(g.cost)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
