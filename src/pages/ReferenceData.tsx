import { useState } from 'react'
import { Plus, Pencil, Trash2, Building2, Users, HardHat, Shapes, LayoutList } from 'lucide-react'
import { PageHeader, SearchInput, EmptyState } from '@/components/ui/Common'
import { Tabs } from '@/components/ui/Tabs'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input, Label } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'
import {
  residentialComplexes as rcInitial,
  designers as designersInitial,
  constructors as constructorsInitial,
  materialCategories as categoriesInitial,
  objectTypes,
} from '@/data/mockData'

const sections = [
  { value: 'complexes', label: 'Житлові комплекси', icon: <Building2 className="h-3.5 w-3.5" /> },
  { value: 'designers', label: 'Дизайнери', icon: <Users className="h-3.5 w-3.5" /> },
  { value: 'constructors', label: 'Виконроби', icon: <HardHat className="h-3.5 w-3.5" /> },
  { value: 'categories', label: 'Категорії матеріалів', icon: <Shapes className="h-3.5 w-3.5" /> },
  { value: 'objectTypes', label: 'Типи об\'єктів', icon: <LayoutList className="h-3.5 w-3.5" /> },
]

interface Row {
  id: string
  columns: Record<string, string>
}

function toRows<T extends { id: string }>(items: T[], map: (item: T) => Record<string, string>): Row[] {
  return items.map((item) => ({ id: item.id, columns: map(item) }))
}

export function ReferenceData() {
  const toast = useToast()
  const [section, setSection] = useState('complexes')

  const [complexes, setComplexes] = useState(rcInitial)
  const [designers, setDesigners] = useState(designersInitial)
  const [constructorsList, setConstructorsList] = useState(constructorsInitial)
  const [categories, setCategories] = useState(categoriesInitial)
  const [types, setTypes] = useState<string[]>([...objectTypes])

  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Record<string, string>>({})

  type SectionConfig = {
    fields: { key: string; label: string }[]
    rows: Row[]
    onSave: (id: string | null, values: Record<string, string>) => void
    onDelete: (id: string) => void
  }

  const config: Record<string, SectionConfig> = {
    complexes: {
      fields: [{ key: 'name', label: 'Назва' }, { key: 'city', label: 'Місто' }, { key: 'developer', label: 'Забудовник' }],
      rows: toRows(complexes, (c) => ({ name: c.name, city: c.city, developer: c.developer ?? '—' })),
      onSave: (id: string | null, values: Record<string, string>) => {
        if (id) setComplexes((l) => l.map((c) => (c.id === id ? { ...c, ...values } : c)))
        else setComplexes((l) => [...l, { id: `rc${Date.now()}`, name: values.name, city: values.city, developer: values.developer }])
      },
      onDelete: (id: string) => setComplexes((l) => l.filter((c) => c.id !== id)),
    },
    designers: {
      fields: [{ key: 'name', label: "Ім'я" }, { key: 'phone', label: 'Телефон' }],
      rows: toRows(designers, (d) => ({ name: d.name, phone: d.phone ?? '—' })),
      onSave: (id: string | null, values: Record<string, string>) => {
        if (id) setDesigners((l) => l.map((d) => (d.id === id ? { ...d, ...values } : d)))
        else setDesigners((l) => [...l, { id: `d${Date.now()}`, name: values.name, phone: values.phone }])
      },
      onDelete: (id: string) => setDesigners((l) => l.filter((d) => d.id !== id)),
    },
    constructors: {
      fields: [{ key: 'name', label: "Ім'я" }, { key: 'phone', label: 'Телефон' }],
      rows: toRows(constructorsList, (c) => ({ name: c.name, phone: c.phone ?? '—' })),
      onSave: (id: string | null, values: Record<string, string>) => {
        if (id) setConstructorsList((l) => l.map((c) => (c.id === id ? { ...c, ...values } : c)))
        else setConstructorsList((l) => [...l, { id: `c${Date.now()}`, name: values.name, phone: values.phone }])
      },
      onDelete: (id: string) => setConstructorsList((l) => l.filter((c) => c.id !== id)),
    },
    categories: {
      fields: [{ key: 'name', label: 'Назва категорії' }, { key: 'unit', label: 'Одиниця виміру' }],
      rows: toRows(categories, (c) => ({ name: c.name, unit: c.unit })),
      onSave: (id: string | null, values: Record<string, string>) => {
        if (id) setCategories((l) => l.map((c) => (c.id === id ? { ...c, ...values } : c)))
        else setCategories((l) => [...l, { id: `mc${Date.now()}`, name: values.name, unit: values.unit }])
      },
      onDelete: (id: string) => setCategories((l) => l.filter((c) => c.id !== id)),
    },
    objectTypes: {
      fields: [{ key: 'name', label: "Тип об'єкта" }],
      rows: types.map((t) => ({ id: t, columns: { name: t } })),
      onSave: (id: string | null, values: Record<string, string>) => {
        if (id) setTypes((l) => l.map((t) => (t === id ? values.name : t)))
        else setTypes((l) => [...l, values.name])
      },
      onDelete: (id: string) => setTypes((l) => l.filter((t) => t !== id)),
    },
  }

  const current = config[section]
  const filteredRows = current.rows.filter((r) =>
    Object.values(r.columns).join(' ').toLowerCase().includes(query.toLowerCase()),
  )

  function openAdd() {
    setEditingId(null)
    setForm(Object.fromEntries(current.fields.map((f) => [f.key, ''])))
    setModalOpen(true)
  }

  function openEdit(row: Row) {
    setEditingId(row.id)
    setForm(row.columns)
    setModalOpen(true)
  }

  function save(e: React.FormEvent) {
    e.preventDefault()
    current.onSave(editingId, form)
    toast(editingId ? 'Запис оновлено' : 'Запис додано', 'success')
    setModalOpen(false)
  }

  function remove(id: string) {
    current.onDelete(id)
    toast('Запис видалено', 'warning')
  }

  return (
    <div>
      <PageHeader title="Довідники" description="Базові довідникові дані, що використовуються у проєктах" />

      <Tabs tabs={sections} value={section} onChange={(v) => { setSection(v); setQuery('') }} />

      <div className="mt-5 mb-4 flex flex-wrap items-center justify-between gap-3">
        <SearchInput value={query} onChange={setQuery} />
        <Button variant="primary" size="sm" onClick={openAdd}>
          <Plus className="h-4 w-4" /> Додати
        </Button>
      </div>

      {filteredRows.length === 0 ? (
        <EmptyState title="Записів не знайдено" />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-white/[0.02] text-left text-xs text-[var(--color-text-muted)]">
                {current.fields.map((f) => (
                  <th key={f.key} className="px-4 py-3 font-medium">{f.label}</th>
                ))}
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id} className="border-b border-[var(--color-border)] last:border-0 hover:bg-white/[0.02]">
                  {current.fields.map((f) => (
                    <td key={f.key} className="px-4 py-3 text-[var(--color-text)]">{row.columns[f.key]}</td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(row)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => remove(row.id)}>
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
        title={editingId ? 'Редагувати запис' : 'Новий запис'}
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Скасувати</Button>
            <Button variant="primary" type="submit" form="reference-form">Зберегти</Button>
          </>
        }
      >
        <form id="reference-form" onSubmit={save} className="space-y-4">
          {current.fields.map((f) => (
            <div key={f.key}>
              <Label>{f.label}</Label>
              <Input
                required={f.key === 'name'}
                value={form[f.key] ?? ''}
                onChange={(e) => setForm((cur) => ({ ...cur, [f.key]: e.target.value }))}
              />
            </div>
          ))}
        </form>
      </Modal>
    </div>
  )
}
