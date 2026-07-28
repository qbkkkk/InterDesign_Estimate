import { useMemo, useState } from 'react'
import { Plus, Pencil, Trash2, Globe, Mail, Phone, Truck } from 'lucide-react'
import { PageHeader, SearchInput, EmptyState } from '@/components/ui/Common'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input, Label, Textarea } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { suppliers as initial, supplierCategories } from '@/data/mockData'
import type { Supplier } from '@/types'
import { useToast } from '@/components/ui/Toast'

const emptySupplier: Omit<Supplier, 'id'> = {
  company: '', category: supplierCategories[0], phone: '', email: '', website: '', contactPerson: '', city: '', notes: '',
}

export function Suppliers() {
  const [list, setList] = useState(initial)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Усі категорії')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Supplier | null>(null)
  const [form, setForm] = useState(emptySupplier)
  const toast = useToast()

  const filtered = useMemo(() => {
    return list.filter((s) => {
      const q = `${s.company} ${s.brand ?? ''} ${s.city} ${s.contactPerson ?? ''}`.toLowerCase().includes(query.toLowerCase())
      const c = category === 'Усі категорії' || s.category === category
      return q && c
    })
  }, [list, query, category])

  function openAdd() {
    setEditing(null)
    setForm(emptySupplier)
    setModalOpen(true)
  }

  function openEdit(s: Supplier) {
    setEditing(s)
    setForm(s)
    setModalOpen(true)
  }

  function save(e: React.FormEvent) {
    e.preventDefault()
    if (editing) {
      setList((l) => l.map((s) => (s.id === editing.id ? { ...editing, ...form } : s)))
      toast('Постачальника оновлено', 'success')
    } else {
      setList((l) => [...l, { ...form, id: `s${Date.now()}` }])
      toast('Постачальника додано', 'success')
    }
    setModalOpen(false)
  }

  function remove(id: string) {
    setList((l) => l.filter((s) => s.id !== id))
    toast('Постачальника видалено', 'warning')
  }

  return (
    <div>
      <PageHeader
        title="Постачальники"
        description={`${list.length} постачальники у базі`}
        actions={
          <Button variant="primary" size="sm" onClick={openAdd}>
            <Plus className="h-4 w-4" /> Додати постачальника
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <SearchInput value={query} onChange={setQuery} placeholder="Пошук за назвою, брендом, містом…" />
        <Select value={category} onChange={(e) => setCategory(e.target.value)} className="w-56">
          <option>Усі категорії</option>
          {supplierCategories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Truck className="h-5 w-5" />} title="Постачальників не знайдено" />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-white/[0.02] text-left text-xs text-[var(--color-text-muted)]">
                <th className="px-4 py-3 font-medium">Компанія</th>
                <th className="px-4 py-3 font-medium">Категорія</th>
                <th className="px-4 py-3 font-medium">Контакт</th>
                <th className="px-4 py-3 font-medium">Місто</th>
                <th className="px-4 py-3 font-medium">Зв'язок</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <p className="font-medium text-[var(--color-text)]">{s.company}</p>
                    {s.brand && <p className="text-xs text-[var(--color-text-dim)]">{s.brand}</p>}
                  </td>
                  <td className="px-4 py-3"><Badge>{s.category}</Badge></td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{s.contactPerson ?? '—'}</td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{s.city}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3 text-[var(--color-text-dim)]">
                      <a href={`tel:${s.phone}`} className="hover:text-[var(--color-accent)]" title={s.phone}><Phone className="h-3.5 w-3.5" /></a>
                      <a href={`mailto:${s.email}`} className="hover:text-[var(--color-accent)]" title={s.email}><Mail className="h-3.5 w-3.5" /></a>
                      {s.website && <span title={s.website}><Globe className="h-3.5 w-3.5" /></span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(s)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => remove(s.id)}>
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
        title={editing ? 'Редагувати постачальника' : 'Новий постачальник'}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Скасувати</Button>
            <Button variant="primary" type="submit" form="supplier-form">Зберегти</Button>
          </>
        }
      >
        <form id="supplier-form" onSubmit={save} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label>Компанія</Label>
            <Input required value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} />
          </div>
          <div>
            <Label>Категорія</Label>
            <Select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
              {supplierCategories.map((c) => <option key={c}>{c}</option>)}
            </Select>
          </div>
          <div>
            <Label>Бренд</Label>
            <Input value={form.brand ?? ''} onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))} />
          </div>
          <div>
            <Label>Телефон</Label>
            <Input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
          <div>
            <Label>Веб-сайт</Label>
            <Input value={form.website ?? ''} onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))} />
          </div>
          <div>
            <Label>Контактна особа</Label>
            <Input value={form.contactPerson ?? ''} onChange={(e) => setForm((f) => ({ ...f, contactPerson: e.target.value }))} />
          </div>
          <div>
            <Label>Місто</Label>
            <Input value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} />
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
