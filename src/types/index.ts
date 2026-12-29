export type CategoryIcon = 'shirt' | 'calendar' | 'shower' | 'papers' | 'alert' | 'drama'
export type CategoryTone = 'royal' | 'crimson' | 'sky'

export interface ChecklistItem {
  id: string
  label: string
  tag?: 'OBLIGATORIO'
  note?: string
  /** Foto opcional (ruta dentro de /public) */
  image?: string
}

/** Un día del calendario de camisas */
export interface ScheduleDay {
  day: string
  date: number
  /** Camisa que se usa ese día */
  itemId?: string
  /** Texto del día (llegada / regreso); si hay camisa, se muestra debajo de ella */
  text?: string
}

export interface Category {
  id: string
  title: string
  subtitle?: string
  icon: CategoryIcon
  tone: CategoryTone
  highlight?: boolean
  optional?: boolean
  items: ChecklistItem[]
  schedule?: ScheduleDay[]
}

export interface Participant {
  participantId: string
  fullName: string
  normalizedName: string
  accessCode: string
  ownerUid: string
  completedItems: string[]
  completedCount: number
  totalItems: number
  progress: number
  createdAt: Date | null
  updatedAt: Date | null
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error' | 'offline'
