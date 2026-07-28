import { useMemo, useState } from 'react'
import { Plus, Pencil, Trash2, Globe, Factory } from 'lucide-react'
import { PageHeader, SearchInput, EmptyState } from '@/components/ui/Common'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input, Label, Textarea } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { manufacturers as initial, supplierCategories } from '@/data/mockData'
import type { Manufacturer } from '@/types'
import { useToast } from '@/components/ui/Toast'

const empty: Omit<Manufacturer, 'id'> = {
  name: '', country: '', category: supplierCategories[0], website: '', phone: '', showroomCity: '', discount: '', priceSegment: 'Середній', warranty: '', leadTime: '', notes: '',
}

export function Manufacturers() {
  const [list, setList] = useState(initial)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Усі категорії')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Manufacturer | null>(null)
  const [form, setForm] = useState(empty)
  const toast = useToast()

  const filtered = useMemo(() => {
    return list.filter((m) => {
      const q = `${m.name} ${m.country} ${m.showroomCity ?? ''}`.toLowerCase().includes(query.toLowerCase())
      const c = category === 'Усі категорії' || m.category === category
      return q && c
    })
  }, [list, query, category])

  function openAdd() {
    setEditing(null)
    setForm(empty)
    setModalOpen(true)
  }
  function openEdit(m: Manufacturer) {
    setEditing(m)
    setForm(m)
    setModalOpen(true)
  }
  function save(e: React.FormEvent) {
    e.preventDefault()
    if (editing) {
      setList((l) => l.map((m) => (m.id === editing.id ? { ...editing, ...form } : m)))
      toast('Виробника оновлено', 'success')
    } else {
      setList((l) => [...l, { ...form, id: `m${Date.now()}` }])
      toast('Виробника додано', 'success')
    }
    setModalOpen(false)
  }
  function remove(id: string) {
    setList((l) => l.filter((m) => m.id !== id))
    toast('Виробника видалено', 'warning')
  }

  return (
    <div>
      <PageHeader
        title="Виробники"
        description={`${list.length} виробники у базі`}
        actions={
          <Button variant="primary" size="sm" onClick={openAdd}>
            <Plus className="h-4 w-4" /> Додати виробника
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <SearchInput value={query} onChange={setQuery} placeholder="Пошук за назвою, країною, шоурумом…" />
        <Select value={category} onChange={(e) => setCategory(e.target.value)} className="w-56">
          <option>Усі категорії</option>
          {supplierCategories.map((c) => <option key={c}>{c}</option>)}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Factory className="h-5 w-5" />} title="Виробників не знайдено" />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
          <table className="w-full min-w-[920px] text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-white/[0.02] text-left text-xs text-[var(--color-text-muted)]">
                <th className="px-4 py-3 font-medium">Назва</th>
                <th className="px-4 py-3 font-medium">Країна</th>
                <th className="px-4 py-3 font-medium">Категорія</th>
                <th className="px-4 py-3 font-medium">Шоурум</th>
                <th className="px-4 py-3 font-medium">Сегмент</th>
                <th className="px-4 py-3 font-medium">Гарантія</th>
                <th className="px-4 py-3 font-medium">Термін поставки</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <p className="flex items-center gap-1.5 font-medium text-[var(--color-text)]">
                      {m.name}
                      {m.website && (
                        <a href="#" onClick={(e) => e.preventDefault()} title={m.website} className="text-[var(--color-text-dim)] hover:text-[var(--color-accent)]">
                          <Globe className="h-3 w-3" />
                        </a>
                      )}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{m.country}</td>
                  <td className="px-4 py-3"><Badge>{m.category}</Badge></td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{m.showroomCity ?? '—'}</td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{m.priceSegment ?? '—'}</td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{m.warranty ?? '—'}</td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{m.leadTime ?? '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(m)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => remove(m.id)}>
                        <Trash2 className="h-3.5 w-3.5 text-[var(--color-danger)]" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Редагувати виробника' : 'Новий виробник'}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Скасувати</Button>
            <Button variant="primary" type="submit" form="manufacturer-form">Зберегти</Button>
          </>
        }
      >
        <form id="manufacturer-form" onSubmit={save} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label>Назва</Label>
            <Input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div>
            <Label>Країна</Label>
            <Input value={form.country} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))} />
          </div>
          <div>
            <Label>Категорія</Label>
            <Select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
              {supplierCategories.map((c) => <option key={c}>{c}</option>)}
            </Select>
          </div>
          <div>
            <Label>Веб-сайт</Label>
            <Input value={form.website ?? ''} onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))} />
          </div>
          <div>
            <Label>Шоурум / місто</Label>
            <Input value={form.showroomCity ?? ''} onChange={(e) => setForm((f) => ({ ...f, showroomCity: e.target.value }))} />
          </div>
          <div>
            <Label>Ціновий сегмент</Label>
            <Select value={form.priceSegment} onChange={(e) => setForm((f) => ({ ...f, priceSegment: e.target.value as Manufacturer['priceSegment'] }))}>
              <option>Економ</option>
              <option>Середній</option>
              <option>Преміум</option>
              <option>Люкс</option>
            </Select>
          </div>
          <div>
            <Label>Гарантія</Label>
            <Input value={form.warranty ?? ''} onChange={(e) => setForm((f) => ({ ...f, warranty: e.target.value }))} />
          </div>
          <div>
            <Label>Термін поставки</Label>
            <Input value={form.leadTime ?? ''} onChange={(e) => setForm((f) => ({ ...f, leadTime: e.target.value }))} />
          </div>
          <div className="sm:col-span-2">
            <Label>Примітки</Label>
            <Textarea rows={3} value={form.notes ?? ''} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
          </div>
        </form>
      </Modal>
    </div>
  )
}
