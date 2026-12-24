import type { PageRequest, Pageable } from '@/server/repository/types'

export type RequestKind = 'newcomer' | 'prayer'
export type RequestView = {
  id: string
  name: string
  phone: string
  choice: string
  message: string
  done: boolean
  createdLabel: string
}

export interface AdminRequestAPI {
  findAll: (kind: RequestKind, pageable: PageRequest) => Promise<Pageable<RequestView>>
  setDone: (id: string, done: boolean) => Promise<void>
  /** 되돌릴 수 없게 완전히 지운다. */
  remove: (id: string) => Promise<void>
}
