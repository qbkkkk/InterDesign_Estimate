import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  FolderKanban,
  Activity,
  CheckCircle2,
  TrendingUp,
  FilePlus2,
  FolderOpen,
  Upload,
  ArrowUpRight,
} from 'lucide-react'

import { Card, CardContent } from '@/components/ui/Card'
import { Badge, statusTone } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useEstimate } from '@/context/EstimateContext'

const activity = [
  { text: 'Кошторис «Апартаменти Ковальчук» оновлено', time: '2 год тому' },
  { text: 'Завантажено специфікацію меблів для «Family Park»', time: 'вчора' },
  { text: 'Проєкт «Офіс IT-компанії "Кодар"» позначено як завершений', time: '3 дні тому' },
  { text: 'Додано нового постачальника', time: '5 днів тому' },
]

export function Dashboard({
  onCreateProject,
}: {
  onCreateProject: () => void
}) {
  const navigate = useNavigate()
  const { projects } = useEstimate()

  const stats = [
    {
      label: 'Всього проєктів',
      value: projects.length,
      icon: FolderKanban,
      tone: 'text-blue-400 bg-blue-500/10',
    },
    {
      label: 'Активні проєкти',
      value: projects.filter((p) => p.status === 'В роботі').length,
      icon: Activity,
      tone: 'text-[var(--color-accent)] bg-[var(--color-accent)]/10',
    },
    {
      label: 'Завершені кошториси',
      value: projects.filter((p) => p.status === 'Завершено').length,
      icon: CheckCircle2,
      tone: 'text-amber-400 bg-amber-500/10',
    },
    {
      label: 'Сума кошторисів',
      value: formatCurrency(
        projects.reduce(
          (sum, p) => sum + p.estimateTotal,
          0
        )
      ),
      icon: TrendingUp,
      tone: 'text-violet-400 bg-violet-500/10',
    },
  ]

  const latest = [...projects]
    .sort(
      (a, b) =>
        +new Date(b.createdAt) -
        +new Date(a.createdAt)
    )
    .slice(0, 4)

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Вітаємо, Max 👋
          </h1>

          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Ось огляд активності по проєктах InterDesign
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/projects')}
          >
            <FolderOpen className="h-4 w-4" />
            Відкрити проєкт
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/price-lists')}
          >
            <Upload className="h-4 w-4" />
            Імпорт прайсу
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={onCreateProject}
          >
            <FilePlus2 className="h-4 w-4" />
            Створити проєкт
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {s.label}
                  </p>

                  <p className="mt-1.5 text-2xl font-semibold">
                    {s.value}
                  </p>
                </div>

                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.tone}`}>
                  <s.icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardContent>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold">
                Останні проєкти
              </p>

              <button
                onClick={() => navigate('/projects')}
                className="flex items-center gap-1 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent)]"
              >
                Усі проєкти
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-1">
              {latest.map((p) => (
                <button
                  key={p.id}
                  onClick={() =>
                    navigate(`/projects/${p.id}`)
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-white/5"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {p.name}
                    </p>

                    <p className="text-xs text-[var(--color-text-dim)]">
                      {p.residentialComplex} · {formatDate(p.createdAt)}
                    </p>
                  </div>

                  <Badge tone={statusTone(p.status)}>
                    {p.status}
                  </Badge>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <p className="mb-4 text-sm font-semibold">
              Остання активність
            </p>

            <div className="space-y-4">
              {activity.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />

                  <div>
                    <p className="text-xs">
                      {a.text}
                    </p>

                    <p className="text-[11px] text-[var(--color-text-dim)]">
                      {a.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
