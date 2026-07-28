import { useState } from 'react'
import { UploadCloud, FileText, FileSpreadsheet, X } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input, Label } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { useToast } from '@/components/ui/Toast'
import { residentialComplexes, designers, constructors } from '@/data/mockData'
import { cn } from '@/lib/utils'

interface UploadSlot {
  key: string
  label: string
  hint: string
  icon: React.ReactNode
}

const uploadSlots: UploadSlot[] = [
  { key: 'album', label: 'Дизайн-альбом (PDF)', hint: 'PDF до 100 МБ', icon: <FileText className="h-4 w-4" /> },
  { key: 'materials', label: 'Специфікація матеріалів (Excel)', hint: 'XLSX', icon: <FileSpreadsheet className="h-4 w-4" /> },
  { key: 'furniture', label: 'Специфікація меблів (Excel)', hint: 'XLSX', icon: <FileSpreadsheet className="h-4 w-4" /> },
  { key: 'price', label: 'Прайс-лист (Excel)', hint: 'XLSX', icon: <FileSpreadsheet className="h-4 w-4" /> },
]

export function CreateProjectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const toast = useToast()
  const [files, setFiles] = useState<Record<string, string | undefined>>({})

  function handleDrop(key: string, e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) setFiles((f) => ({ ...f, [key]: file.name }))
  }

  function handlePick(key: string, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) setFiles((f) => ({ ...f, [key]: file.name }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    toast('Проєкт створено', 'success')
    setFiles({})
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Новий проєкт"
      description="Заповніть основну інформацію та завантажте файли проєкту"
      size="xl"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Скасувати
          </Button>
          <Button variant="primary" form="create-project-form" type="submit">
            Створити проєкт
          </Button>
        </>
      }
    >
      <form id="create-project-form" onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label>Назва проєкту</Label>
            <Input required placeholder="напр. Апартаменти Ковальчук" />
          </div>
          <div>
            <Label>Ім'я клієнта</Label>
            <Input required placeholder="Прізвище, ім'я" />
          </div>
          <div>
            <Label>Телефон</Label>
            <Input placeholder="+380 XX XXX XXXX" />
          </div>
          <div>
            <Label>Житловий комплекс</Label>
            <Select defaultValue="">
              <option value="" disabled>Оберіть ЖК</option>
              {residentialComplexes.map((rc) => (
                <option key={rc.id} value={rc.id}>{rc.name}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label>Адреса</Label>
            <Input placeholder="Вулиця, будинок, квартира" />
          </div>
          <div>
            <Label>Дизайнер</Label>
            <Select defaultValue="">
              <option value="" disabled>Оберіть дизайнера</option>
              {designers.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label>Виконроб</Label>
            <Select defaultValue="">
              <option value="" disabled>Оберіть виконроба</option>
              {constructors.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label>Тип об'єкта</Label>
            <Select defaultValue="Квартира">
              <option>Квартира</option>
              <option>Будинок</option>
              <option>Офіс</option>
              <option>Комерція</option>
            </Select>
          </div>
          <div>
            <Label>Площа (м²)</Label>
            <Input type="number" min={0} placeholder="0" />
          </div>
          <div>
            <Label>Статус</Label>
            <Select defaultValue="Новий">
              <option>Новий</option>
              <option>В роботі</option>
              <option>Завершено</option>
            </Select>
          </div>
          <div>
            <Label>Прайс-лист</Label>
            <Select defaultValue="Стандарт">
              <option>Стандарт</option>
              <option>Преміум</option>
              <option>Індивідуальний</option>
            </Select>
          </div>
        </div>

        <div>
          <Label className="mb-2.5">Файли проєкту</Label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {uploadSlots.map((slot) => {
              const fileName = files[slot.key]
              return (
                <div
                  key={slot.key}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop(slot.key, e)}
                  className={cn(
                    'relative flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[var(--color-border)] px-4 py-5 text-center transition-colors hover:border-[var(--color-accent)]/40 hover:bg-white/[0.02]',
                    fileName && 'border-[var(--color-accent)]/40 bg-[var(--color-accent)]/5',
                  )}
                >
                  <input
                    type="file"
                    onChange={(e) => handlePick(slot.key, e)}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                  {fileName ? (
                    <>
                      <div className="flex items-center gap-1.5 text-[var(--color-accent)]">
                        {slot.icon}
                        <span className="max-w-[180px] truncate text-xs font-medium">{fileName}</span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setFiles((f) => ({ ...f, [slot.key]: undefined }))
                        }}
                        className="relative z-10 mt-1 flex items-center gap-1 text-[11px] text-[var(--color-text-dim)] hover:text-[var(--color-danger)]"
                      >
                        <X className="h-3 w-3" /> Прибрати
                      </button>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="h-5 w-5 text-[var(--color-text-dim)]" />
                      <p className="text-xs font-medium text-[var(--color-text)]">{slot.label}</p>
                      <p className="text-[11px] text-[var(--color-text-dim)]">{slot.hint} · перетягніть або оберіть</p>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </form>
    </Modal>
  )
}
