import { useMemo, useState } from 'react'
import { ArrowUpDown, Filter } from 'lucide-react'
import { SearchInput } from '@/components/ui/Common'
import { Select } from '@/components/ui/Select'
import { cn } from '@/lib/utils'

export interface GridColumn {
  key: string
  label: string
  editable?: boolean
  align?: 'left' | 'right' | 'center'
}

export function DataGridTab({
  columns,
  rows: initialRows,
  filterKey,
}: {
  columns: GridColumn[]
  rows: Record<string, string | number>[]
  filterKey?: string
}) {
  const [rows, setRows] = useState(initialRows)
  const [query, setQuery] = useState('')
  const [filterValue, setFilterValue] = useState('Усі')
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortAsc, setSortAsc] = useState(true)

  const filterOptions = useMemo(() => {
    if (!filterKey) return []
    return ['Усі', ...Array.from(new Set(initialRows.map((r) => String(r[filterKey]))))]
  }, [filterKey, initialRows])

  const visible = useMemo(() => {
    let data = rows.filter((r) =>
      Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase()),
    )
    if (filterKey && filterValue !== 'Усі') {
      data = data.filter((r) => String(r[filterKey]) === filterValue)
    }
    if (sortKey) {
      data = [...data].sort((a, b) => {
        const av = a[sortKey]
        const bv = b[sortKey]
        const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv))
        return sortAsc ? cmp : -cmp
      })
    }
    return data
  }, [rows, query, filterKey, filterValue, sortKey, sortAsc])

  function updateCell(rowIdx: number, key: string, value: string) {
    setRows((r) => {
      const copy = [...r]
      const target = visible[rowIdx]
      const realIdx = r.indexOf(target)
      copy[realIdx] = { ...copy[realIdx], [key]: value }
      return copy
    })
  }

  function toggleSort(key: string) {
    if (sortKey === key) setSortAsc((a) => !a)
    else {
      setSortKey(key)
      setSortAsc(true)
    }
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <SearchInput value={query} onChange={setQuery} placeholder="Пошук по таблиці…" />
        {filterKey && (
          <div className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-[var(--color-text-dim)]" />
            <Select value={filterValue} onChange={(e) => setFilterValue(e.target.value)} className="w-40">
              {filterOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </Select>
          </div>
        )}
        <p className="ml-auto text-xs text-[var(--color-text-dim)]">{visible.length} з {rows.length} позицій</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-white/[0.02] text-left text-xs text-[var(--color-text-muted)]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => toggleSort(col.key)}
                  className={cn('cursor-pointer select-none px-4 py-3 font-medium', col.align === 'right' && 'text-right')}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    <ArrowUpDown className="h-3 w-3 opacity-40" />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row, i) => (
              <tr key={i} className="border-b border-[var(--color-border)] last:border-0 hover:bg-white/[0.02]">
                {columns.map((col) => (
                  <td key={col.key} className={cn('px-4 py-2.5 text-[var(--color-text)]', col.align === 'right' && 'text-right')}>
                    {col.editable ? (
                      <input
                        defaultValue={row[col.key]}
                        onBlur={(e) => updateCell(i, col.key, e.target.value)}
                        className="w-full min-w-[60px] rounded-md bg-transparent px-1.5 py-1 outline-none focus:bg-[#0D1420] focus:ring-1 focus:ring-[var(--color-accent)]/40"
                      />
                    ) : (
                      <span className="px-1.5">{row[col.key]}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
