export type ProjectStatus = 'Новий' | 'В роботі' | 'Завершено'
export type ObjectType = 'Квартира' | 'Будинок' | 'Офіс' | 'Комерція'
export type PriceListTier = 'Стандарт' | 'Преміум' | 'Індивідуальний'

export interface Project {
  id: string
  name: string
  residentialComplex: string
  client: string
  clientPhone: string
  designer: string
  constructor: string
  objectType: ObjectType
  area: number
  status: ProjectStatus
  createdAt: string
  estimateTotal: number
  filesUploaded: number
  priceList: PriceListTier
  address?: string
  archived?: boolean
}

export interface Supplier {
  id: string
  company: string
  category: string
  brand?: string
  phone: string
  email: string
  website?: string
  contactPerson?: string
  city: string
  notes?: string
}

export interface Manufacturer {
  id: string
  name: string
  country: string
  website?: string
  category: string
  phone?: string
  showroomCity?: string
  discount?: string
  priceSegment?: 'Економ' | 'Середній' | 'Преміум' | 'Люкс'
  warranty?: string
  leadTime?: string
  notes?: string
}

export interface PriceListEntry {
  id: string
  name: string
  date: string
  version: string
  description: string
  active: boolean
  itemCount: number
}

export interface ResidentialComplex {
  id: string
  name: string
  city: string
  developer?: string
}

export interface Person {
  id: string
  name: string
  phone?: string
  email?: string
}

export interface MaterialCategory {
  id: string
  name: string
  unit: string
}

export interface EstimateRow {
  id: string
  work: string
  material: string
  quantity: number
  unit: string
  price: number
  category: string
}

export interface ValidationIssue {
  id: string
  type: 'Відсутній матеріал' | 'Відсутні меблі' | 'Дублікат позиції' | 'Відсутня ціна' | 'Невідомий виробник' | 'Розірваний зв\'язок з постачальником'
  severity: 'warning' | 'error'
  message: string
  location: string
}
