import type { Church } from '@/lib/church'

export interface AdminChurchAPI {
  find: () => Promise<Church>
  save: (church: Church) => Promise<void>
}
