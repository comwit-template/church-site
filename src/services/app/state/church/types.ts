import type { Query } from '@comwit/state'
import type { Album, Bulletin, Church, News, Sermon } from '@/lib/church'
import type { Home } from '@/services/app/api/church'
import type { Pageable } from '@/server/repository/types'

export type SermonArg = { search: string; service: string; page: number }

export type ChurchState = {
  info: Query<Church | null>
  home: Query<Home | null>
  sermons: Query<Pageable<Sermon>, SermonArg>
  sermonArg: SermonArg
  sermon: Query<Sermon | null, string, Sermon>
  bulletins: Query<Pageable<Bulletin>, { page: number }>
  bulletinPage: number
  bulletin: Query<Bulletin | null, string, Bulletin>
  news: Query<Pageable<News>, { category: string; page: number }>
  newsArg: { category: string; page: number }
  newsItem: Query<News | null, string, News>
  albums: Query<Pageable<Album>, { page: number }>
  albumPage: number
  album: Query<Album | null, string, Album>
}

export type ChurchActions = {
  /** 설교를 찾는다. 조건이 바뀌면 첫 쪽부터 다시 본다. */
  findSermons(change: Partial<SermonArg>): void
  setBulletinPage(page: number): void
  findNews(change: Partial<ChurchState['newsArg']>): void
  setAlbumPage(page: number): void
}
