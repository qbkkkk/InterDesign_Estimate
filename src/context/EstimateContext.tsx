import { createContext, useContext, useState, ReactNode } from 'react'
import type { Project } from '@/types'
import { projects as initialProjects } from '@/data/mockData'

interface EstimateContextType {
  projects: Project[]
  addProject: (project: Project) => void
  updateProject: (id: string, data: Partial<Project>) => void
  deleteProject: (id: string) => void
}

const EstimateContext = createContext<EstimateContextType | undefined>(undefined)

export function EstimateProvider({ children }: { children: ReactNode }) {

  const [projects, setProjects] = useState<Project[]>(initialProjects)


  function addProject(project: Project) {
    setProjects(prev => [
      ...prev,
      project
    ])
  }


  function updateProject(
    id: string,
    data: Partial<Project>
  ) {
    setProjects(prev =>
      prev.map(project =>
        project.id === id
          ? {
              ...project,
              ...data
            }
          : project
      )
    )
  }


  function deleteProject(id: string) {
    setProjects(prev =>
      prev.filter(project =>
        project.id !== id
      )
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
    throw new Error(
      'useEstimate must be used inside EstimateProvider'
    )
  }


  return context
}
