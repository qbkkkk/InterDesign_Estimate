import { createContext, useContext, useState, ReactNode } from 'react'
import type { Project } from '@/types'
import { projects as initialProjects } from '@/data/mockData'

type EstimateContextType = {
  projects: Project[]
  addProject: (project: Project) => void
  updateProject: (project: Project) => void
  deleteProject: (id: string) => void
}

const EstimateContext = createContext<EstimateContextType | undefined>(undefined)

export function EstimateProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects)

  const addProject = (project: Project) => {
    setProjects((prev) => [...prev, project])
  }

  const updateProject = (project: Project) => {
    setProjects((prev) =>
      prev.map((item) =>
        item.id === project.id ? project : item
      )
    )
  }

  const deleteProject = (id: string) => {
    setProjects((prev) =>
      prev.filter((project) => project.id !== id)
    )
  }

  return (
    <EstimateContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        deleteProject,
      }}
    >
      {children}
    </EstimateContext.Provider>
  )
}

export function useEstimate() {
  const context = useContext(EstimateContext)

  if (!context) {
    throw new Error('useEstimate must be used inside EstimateProvider')
  }

  return context
}
