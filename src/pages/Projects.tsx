import { useMemo, useState } from 'react'
import { FolderKanban, Plus } from 'lucide-react'
import { PageHeader, SearchInput, EmptyState } from '@/components/ui/Common'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { useEstimate } from '@/context/EstimateContext'

export function Projects({ onCreateProject }: { onCreateProject: () => void }) {
  const { projects } = useEstimate()

  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('Усі статуси')

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const searchText = `
        ${p.name ?? ''}
        ${p.client ?? ''}
        ${p.residentialComplex ?? ''}
      `.toLowerCase()

      const matchesQuery = searchText.includes(query.toLowerCase())
      const matchesStatus =
        status === 'Усі статуси' || p.status === status

      return matchesQuery && matchesStatus
    })
  }, [projects, query, status])

  return (
    <div>
      <PageHeader
        title="Проєкти"
        description={`${projects.length} проєкти загалом`}
        actions={
          <Button
            variant="primary"
            size="sm"
            onClick={onCreateProject}
          >
            <Plus className="h-4 w-4" />
            Створити проєкт
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Пошук проєктів, клієнтів, ЖК…"
        />

        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-44"
        >
          <option>Усі статуси</option>
          <option>Новий</option>
          <option>В роботі</option>
          <option>Завершено</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FolderKanban className="h-5 w-5" />}
          title="Проєктів не знайдено"
          description="Спробуйте змінити критерії пошуку або створіть новий проєкт."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={onCreateProject}
            >
              <Plus className="h-4 w-4" />
              Створити проєкт
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  )
}
