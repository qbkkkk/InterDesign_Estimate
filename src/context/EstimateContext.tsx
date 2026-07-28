import { createContext, useContext, useState, ReactNode } from 'react'

export type Project = {
  id: string
  name: string
  client: string
  residentialComplex: string
  status: string
  area?: number
}

type EstimateContextType = {
  projects: Project[]
  addProject: (project: Project) => void
}

const EstimateContext = createContext<EstimateContextType | undefined>(undefined)

export function EstimateProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([])

  const addProject = (project: Project) => {
    setProjects((prev) => [...prev, project])
  }

  return (
    <EstimateContext.Provider
      value={{
        projects,
        addProject,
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
