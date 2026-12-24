import type { Query } from '@comwit/state'
import type { RequestKind, RequestView } from '@/services/admin/api/request'
import type { Pageable } from '@/server/repository/types'

export type { RequestKind, RequestView } from '@/services/admin/api/request'
export type RequestArg = { kind: RequestKind; page: number }
export type AdminRequestState = { list: Query<Pageable<RequestView>, RequestArg>; arg: RequestArg }
export type AdminRequestActions = {
  show(change: Partial<RequestArg>): void
  setDone(id: string, done: boolean): Promise<void>
  remove(id: string): Promise<void>
}
