import { model, query } from '@comwit/state'
import { emptyPage } from '@/lib/church'
import { adminRequest, type RequestView } from '@/services/admin/api/request'
import type { Pageable } from '@/server/repository/types'
import type { AdminRequestState, RequestArg } from './types'

export const request = model<AdminRequestState>({
  list: query<Pageable<RequestView>, RequestArg>({
    initialData: emptyPage(),
    queryFn: ({ kind, page }) => adminRequest.findAll(kind, { page, limit: 20 }),
  }),
  arg: { kind: 'newcomer', page: 1 },
})
