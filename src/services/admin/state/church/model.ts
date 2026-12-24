import { model, query } from '@comwit/state'
import type { Church } from '@/lib/church'
import { adminChurch } from '@/services/admin/api/church'
import type { AdminChurchState } from './types'

export const church = model<AdminChurchState>({
  info: query<Church | null>({ initialData: null, queryFn: () => adminChurch.find() }),
  saving: false,
})
