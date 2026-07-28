import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  LayoutGrid,
  FileImage,
  Boxes,
  Sofa,
  Calculator,
  Truck,
  ShieldAlert,
  FileBarChart2,
} from 'lucide-react'

import { Tabs } from '@/components/ui/Tabs'
import { Badge, statusTone } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/Common'
import { Button } from '@/components/ui/Button'
import { useEstimate } from '@/context/EstimateContext'

import { OverviewTab } from '@/components/project-tabs/OverviewTab'
import { AlbumTab } from '@/components/project-tabs/AlbumTab'
import { DataGridTab } from '@/components/project-tabs/DataGridTab'
import { EstimateTab } from '@/components/project-tabs/EstimateTab'
import { PurchasingTab } from '@/components/project-tabs/PurchasingTab'
import { ValidationTab } from '@/components/project-tabs/ValidationTab'
import { ReportsTab } from '@/components/project-tabs/ReportsTab'

const materialsColumns = [
  { key: 'no', label: '№' },
  { key: 'name', label: 'Назва', editable: true },
  { key: 'mark', label: '№ на кресленні / Тип', editable: true },
  { key: 'length', label: 'Довжина, мм', align: 'right' as const, editable: true },
  { key: 'width', label: 'Ширина, мм', align: 'right' as const, editable: true },
  { key: 'qty', label: 'Кіл-ть', align: 'right' as const, editable: true },
  { key: 'unit', label: 'Од. виміру', editable: true },
  { key: 'category', label: 'Категорія' },
]

const materialsRows = [
  { no: 1, name: 'Декоративна штукатурка S 1002-Y50R', mark: '—', length: '', width: '', qty: 1, unit: 'компл', category: 'Стіни' },
  { no: 2, name: 'Плитка Leoceramika Grafito', mark: 'ПЛ-01', length: 600, width: 600, qty: 34, unit: 'м²', category: 'Плитка' },
  { no: 3, name: 'Змішувач Miraggio Bocca', mark: 'СТ-04', length: '', width: '', qty: 3, unit: 'шт', category: 'Сантехніка' },
  { no: 4, name: 'Фарба Tikkurila Joker', mark: '—', length: '', width: '', qty: 12, unit: 'л', category: 'Фарба' },
  { no: 5, name: 'Світильник Atmolight Orbit', mark: 'ОС-02', length: 320, width: 320, qty: 12, unit: 'шт', category: 'Освітлення' },
]

const furnitureColumns = [
  { key: 'mark', label: 'Марка', editable: true },
  { key: 'name', label: 'Назва', editable: true },
  { key: 'height', label: 'Висота, мм', align: 'right' as const, editable: true },
  { key: 'width', label: 'Ширина, мм', align: 'right' as const, editable: true },
  { key: 'depth', label: 'Глибина, мм', align: 'right' as const, editable: true },
  { key: 'qty', label: 'Кількість, шт', align: 'right' as const, editable: true },
  { key: 'material', label: 'Колір / матеріал', editable: true },
]

const furnitureRows = [
  { mark: 'М-01', name: 'Кухонний гарнітур', height: 720, width: 3400, depth: 600, qty: 1, material: 'МДФ, білий мат' },
  { mark: 'М-02', name: 'Шафа-купе в спальню', height: 2400, width: 2200, depth: 600, qty: 1, material: 'ЛДСП, дуб сонома' },
]

const tabDefs = [
  { value: 'overview', label: 'Огляд', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
  { value: 'album', label: 'Альбом', icon: <FileImage className="h-3.5 w-3.5" /> },
  { value: 'materials', label: 'Матеріали', icon: <Boxes className="h-3.5 w-3.5" /> },
  { value: 'furniture', label: 'Меблі', icon: <Sofa className="h-3.5 w-3.5" /> },
  { value: 'estimate', label: 'Кошторис', icon: <Calculator className="h-3.5 w-3.5" /> },
  { value: 'purchasing', label: 'Закупівля', icon: <Truck className="h-3.5 w-3.5" /> },
  { value: 'validation', label: 'Валідація', icon: <ShieldAlert className="h-3.5 w-3.5" />, badge: 2 },
  { value: 'reports', label: 'Звіти', icon: <FileBarChart2 className="h-3.5 w-3.5" /> },
]

export function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { projects } = useEstimate()

  const [tab, setTab] = useState('overview')

  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <EmptyState
        title="Проєкт не знайдено"
        description="Можливо, його було видалено або переміщено."
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/projects')}
          >
            До списку проєктів
          </Button>
        }
      />
    )
  }

  return (
    <div>
      <button
        onClick={() => navigate('/projects')}
        className="mb-4 flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Усі проєкти
      </button>

      <div className="mb-5">
        <div className="flex items-center gap-2.5">
          <h1 className="text-xl font-semibold">
            {project.name}
          </h1>

          <Badge tone={statusTone(project.status)}>
            {project.status}
          </Badge>
        </div>

        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          {project.residentialComplex} · {project.client}
        </p>
      </div>

      <Tabs
        tabs={tabDefs}
        value={tab}
        onChange={setTab}
      />

      <div className="mt-5">
        {tab === 'overview' && <OverviewTab project={project} />}
        {tab === 'album' && <AlbumTab />}

        {tab === 'materials' && (
          <DataGridTab
            columns={materialsColumns}
            rows={materialsRows}
            filterKey="category"
          />
        )}

        {tab === 'furniture' && (
          <DataGridTab
            columns={furnitureColumns}
            rows={furnitureRows}
          />
        )}

        {tab === 'estimate' && <EstimateTab />}
        {tab === 'purchasing' && <PurchasingTab />}
        {tab === 'validation' && <ValidationTab />}
        {tab === 'reports' && <ReportsTab />}
      </div>
    </div>
  )
}
