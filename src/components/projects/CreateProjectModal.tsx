import { useState } from 'react'
import { UploadCloud, FileText, FileSpreadsheet, X } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input, Label } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { useToast } from '@/components/ui/Toast'
import { residentialComplexes, designers, constructors } from '@/data/mockData'
import { cn } from '@/lib/utils'
import { useEstimate } from '@/context/EstimateContext'
import type { Project } from '@/types'

interface UploadSlot {
  key: string
  label: string
  hint: string
  icon: React.ReactNode
}

const uploadSlots: UploadSlot[] = [
  {
    key: 'album',
    label: 'Дизайн-альбом (PDF)',
    hint: 'PDF до 100 МБ',
    icon: <FileText className="h-4 w-4" />,
  },
  {
    key: 'materials',
    label: 'Специфікація матеріалів (Excel)',
    hint: 'XLSX',
    icon: <FileSpreadsheet className="h-4 w-4" />,
  },
  {
    key: 'furniture',
    label: 'Специфікація меблів (Excel)',
    hint: 'XLSX',
    icon: <FileSpreadsheet className="h-4 w-4" />,
  },
  {
    key: 'price',
    label: 'Прайс-лист (Excel)',
    hint: 'XLSX',
    icon: <FileSpreadsheet className="h-4 w-4" />,
  },
]

export function CreateProjectModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const toast = useToast()
  const { addProject } = useEstimate()

  const [files, setFiles] =
    useState<Record<string, File | undefined>>({})

  const [loading, setLoading] = useState(false)

  function handleDrop(key: string, e: React.DragEvent) {
    e.preventDefault()

    const file = e.dataTransfer.files?.[0]

    if (file) {
      setFiles((prev) => ({
        ...prev,
        [key]: file,
      }))
    }
  }

  function handlePick(
    key: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0]

    if (file) {
      setFiles((prev) => ({
        ...prev,
        [key]: file,
      }))
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    setLoading(true)

    const form = new FormData(
      e.currentTarget as HTMLFormElement
    )

    const newProject: Project = {
      id: crypto.randomUUID(),
      name: form.get('name') as string,
      client: form.get('customer') as string,
      clientPhone: form.get('phone') as string || '',
      residentialComplex:
        form.get('residential_complex') as string || '—',
      designer:
        form.get('designer') as string || '',
      constructor:
        form.get('constructor') as string || '',
      objectType: 'Квартира',
      area: 0,
      status:
        form.get('status') as Project['status'],
      createdAt:
        new Date().toISOString().split('T')[0],
      estimateTotal: 0,
      filesUploaded: Object.keys(files).length,
      priceList: 'Стандарт',
    }

    addProject(newProject)

    toast(
      `Проєкт "${newProject.name}" створено`,
      'success'
    )

    setFiles({})
    setLoading(false)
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

          <Button
            variant="primary"
            form="create-project-form"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Створення...' : 'Створити проєкт'}
          </Button>
        </>
      }
    >
      <form
        id="create-project-form"
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="sm:col-span-2">
            <Label>Назва проєкту</Label>
            <Input
              name="name"
              required
              placeholder="Напр. Апартаменти Ковальчук"
            />
          </div>

          <div>
            <Label>Ім'я клієнта</Label>
            <Input
              name="customer"
              required
              placeholder="Прізвище, ім'я"
            />
          </div>

          <div>
            <Label>Телефон</Label>
            <Input
              name="phone"
              placeholder="+380 XX XXX XXXX"
            />
          </div>

          <div>
            <Label>Житловий комплекс</Label>

            <Select
              name="residential_complex"
              defaultValue=""
            >
              <option value="" disabled>
                Оберіть ЖК
              </option>

              {residentialComplexes.map((rc) => (
                <option key={rc.id} value={rc.name}>
                  {rc.name}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label>Адреса</Label>
            <Input
              name="address"
              placeholder="Вулиця, будинок, квартира"
            />
          </div>

          <div>
            <Label>Дизайнер</Label>

            <Select name="designer" defaultValue="">
              <option value="" disabled>
                Оберіть дизайнера
              </option>

              {designers.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label>Конструктор</Label>

            <Select name="constructor" defaultValue="">
              <option value="" disabled>
                Оберіть конструктора
              </option>

              {constructors.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label>Статус</Label>

            <Select name="status" defaultValue="Новий">
              <option>Новий</option>
              <option>В роботі</option>
              <option>Завершено</option>
            </Select>
          </div>

        </div>

        <div>
          <Label className="mb-2.5">
            Файли проєкту
          </Label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            {uploadSlots.map((slot) => {
              const file = files[slot.key]

              return (
                <div
                  key={slot.key}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop(slot.key, e)}
                  className={cn(
                    'relative flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed px-4 py-5 text-center',
                    file &&
                    'border-[var(--color-accent)] bg-[var(--color-accent)]/5'
                  )}
                >
                  <input
                    type="file"
                    onChange={(e) =>
                      handlePick(slot.key, e)
                    }
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />

                  {file ? (
                    <>
                      <div className="flex items-center gap-2">
                        {slot.icon}
                        <span className="text-xs">
                          {file.name}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setFiles((prev) => ({
                            ...prev,
                            [slot.key]: undefined,
                          }))
                        }
                        className="mt-2 text-xs"
                      >
                        <X className="inline h-3 w-3" />
                        Прибрати
                      </button>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="h-5 w-5" />
                      <p className="text-xs">
                        {slot.label}
                      </p>
                      <p className="text-[11px]">
                        {slot.hint}
                      </p>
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
