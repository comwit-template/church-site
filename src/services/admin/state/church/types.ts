import type { Query } from '@comwit/state'
import type { Church } from '@/lib/church'

export type AdminChurchState = { info: Query<Church | null>; saving: boolean }
export type AdminChurchActions = { save(church: Church): Promise<void> }
