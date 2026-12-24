import type { Album, Bulletin, Church, HomePhoto, News, Sermon } from '@/lib/church'
import type { PageRequest, Pageable } from '@/server/repository/types'

export interface ChurchAPI {
  /** 교회 이름, 예배 시간, 안내, 연락처 */
  find: () => Promise<Church>
  /** 첫 화면에 놓을 최근 설교, 이번 주 주보, 소식, 사진 */
  findHome: () => Promise<Home>
  findSermons: (filter: SermonFilter, pageable: PageRequest) => Promise<Pageable<Sermon>>
  /** 없는 내용은 null */
  findSermon: (id: string) => Promise<Sermon | null>
  findBulletins: (pageable: PageRequest) => Promise<Pageable<Bulletin>>
  findBulletin: (id: string) => Promise<Bulletin | null>
  findNews: (filter: NewsFilter, pageable: PageRequest) => Promise<Pageable<News>>
  findNewsItem: (id: string) => Promise<News | null>
  findAlbums: (pageable: PageRequest) => Promise<Pageable<Album>>
  findAlbum: (id: string) => Promise<Album | null>
}

export type SermonFilter = { search: string; service: string }
export type NewsFilter = { category: string }

export type Home = {
  sermons: Sermon[]
  bulletin: Bulletin | null
  news: News[]
  photos: HomePhoto[]
}
