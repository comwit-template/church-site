import type { Query } from '@comwit/state'
import type { ContentKind, ContentMap } from '@/services/admin/api/content'
import type { Pageable } from '@/server/repository/types'

export type { ContentKind, ContentMap } from '@/services/admin/api/content'
export type ListArg = { search: string; page: number }

export type AdminContentState = {
  [K in ContentKind]: Query<Pageable<ContentMap[K]['view']>, ListArg>
} & {
  args: Record<ContentKind, ListArg>
  saving: boolean
}

export type AdminContentActions = {
  find(kind: ContentKind, change: Partial<ListArg>): void
  /** 저장하면 true. 실패하면 이유를 알리고 false. */
  save<K extends ContentKind>(kind: K, id: string | null, input: ContentMap[K]['input']): Promise<boolean>
  remove(kind: ContentKind, id: string, title: string): Promise<void>
}
