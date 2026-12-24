import type {
  Album,
  AlbumInput,
  Bulletin,
  BulletinInput,
  News,
  NewsInput,
  Sermon,
  SermonInput,
} from '@/lib/church'
import type { PageRequest, Pageable } from '@/server/repository/types'

/** 관리자에서 같은 방식으로 고치는 네 가지 내용. */
export type ContentMap = {
  sermon: { view: Sermon; input: SermonInput }
  bulletin: { view: Bulletin; input: BulletinInput }
  news: { view: News; input: NewsInput }
  album: { view: Album; input: AlbumInput }
}
export type ContentKind = keyof ContentMap

export interface AdminContentAPI {
  findAll: <K extends ContentKind>(
    kind: K,
    filter: { search: string },
    pageable: PageRequest,
  ) => Promise<Pageable<ContentMap[K]['view']>>
  /** id 가 null 이면 새로 만든다. */
  save: <K extends ContentKind>(kind: K, id: string | null, input: ContentMap[K]['input']) => Promise<void>
  remove: (kind: ContentKind, id: string) => Promise<void>
}
