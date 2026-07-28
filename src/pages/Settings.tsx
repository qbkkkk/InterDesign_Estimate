import { useState } from 'react'
import { Building2, Bell, Database, Palette, FolderCog } from 'lucide-react'
import { PageHeader } from '@/components/ui/Common'
import { Card, CardContent } from '@/components/ui/Card'
import { Input, Label } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-[var(--color-accent)]' : 'bg-white/10'}`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </button>
  )
}

export function Settings() {
  const toast = useToast()
  const [notifications, setNotifications] = useState({ estimates: true, uploads: true, validation: false })

  return (
    <div>
      <PageHeader title="Налаштування" description="Загальні налаштування застосунку InterDesign Estimate" />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardContent>
            <div className="mb-4 flex items-center gap-2.5">
              <Building2 className="h-4 w-4 text-[var(--color-accent)]" />
              <p className="text-sm font-semibold">Компанія</p>
            </div>
            <div className="space-y-3">
              <div>
                <Label>Назва компанії</Label>
                <Input defaultValue="InterDesign" />
              </div>
              <div>
                <Label>Валюта кошторисів</Label>
                <Select defaultValue="UAH">
                  <option value="UAH">Гривня (UAH)</option>
                  <option value="USD">Долар США (USD)</option>
                  <option value="EUR">Євро (EUR)</option>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="mb-4 flex items-center gap-2.5">
              <Bell className="h-4 w-4 text-[var(--color-accent)]" />
              <p className="text-sm font-semibold">Сповіщення</p>
            </div>
            <div className="space-y-3">
              {[
                { key: 'estimates', label: 'Оновлення кошторисів' },
                { key: 'uploads', label: 'Завантаження файлів' },
                { key: 'validation', label: 'Помилки валідації' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <span className="text-sm text-[var(--color-text-muted)]">{item.label}</span>
                  <Toggle
                    checked={notifications[item.key as keyof typeof notifications]}
                    onChange={(v) => setNotifications((n) => ({ ...n, [item.key]: v }))}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="mb-4 flex items-center gap-2.5">
              <FolderCog className="h-4 w-4 text-[var(--color-accent)]" />
              <p className="text-sm font-semibold">Локальне сховище проєктів</p>
            </div>
            <div>
              <Label>Шлях до папки проєктів</Label>
              <Input defaultValue="C:\InterDesign\Projects" />
            </div>
            <p className="mt-2 text-xs text-[var(--color-text-dim)]">
              Кожен проєкт зберігається локально у власній папці з файлами альбому, специфікацій та кошторису.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="mb-4 flex items-center gap-2.5">
              <Database className="h-4 w-4 text-[var(--color-accent)]" />
              <p className="text-sm font-semibold">База даних</p>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--color-text-muted)]">SQLite, локальна</span>
              <Button variant="secondary" size="sm" onClick={() => toast('Резервну копію створено', 'success')}>
                Створити бекап
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardContent>
            <div className="mb-4 flex items-center gap-2.5">
              <Palette className="h-4 w-4 text-[var(--color-accent)]" />
              <p className="text-sm font-semibold">Вигляд</p>
            </div>
            <p className="text-sm text-[var(--color-text-muted)]">
              Застосунок працює у темному режимі — єдиному доступному стилі оформлення.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-5 flex justify-end">
        <Button variant="primary" size="sm" onClick={() => toast('Налаштування збережено', 'success')}>
          Зберегти зміни
        </Button>
      </div>
    </div>
  )
}
