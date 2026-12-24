import { keepPreviousData, model, query, type QuerySeedContext } from '@comwit/state'
import { emptyPage, type Album, type Bulletin, type Church, type News, type Sermon } from '@/lib/church'
import { sampleChurch } from '@/lib/sample-church'
import { sampleSite } from '@/lib/site-mode'
import type { Pageable } from '@/server/repository/types'
import { church as liveChurch, type Home } from '@/services/app/api/church'
import type { ChurchState, SermonArg } from './types'

// 견본과 실제가 갈리는 곳은 여기 하나다. api/*/index.ts 는 빌드가 통째로 바꿔 쓰므로 조건을 넣을 수 없다.
const api = sampleSite ? sampleChurch : liveChurch

type Seed = QuerySeedContext<ChurchState>
/** 목록에서 넘어온 상세는 목록에 있던 내용을 바로 그린다. */
const from = <T extends { id: string }>(id: string, ...lists: (T[] | undefined)[]) =>
  lists.flatMap((list) => list ?? []).find((item) => item.id === id)

export const church = model<ChurchState>({
  info: query<Church | null>({ initialData: null, queryFn: () => api.find() }),
  home: query<Home | null>({ initialData: null, queryFn: () => api.findHome() }),

  sermonArg: { search: '', service: '', page: 1 },
  sermons: query<Pageable<Sermon>, SermonArg>({
    initialData: emptyPage(),
    queryFn: ({ search, service, page }) => api.findSermons({ search, service }, { page, limit: 9 }),
    placeholderData: keepPreviousData,
  }),
  sermon: query<Sermon | null, string, Sermon>({
    initialData: null,
    queryFn: (id) => api.findSermon(id),
    seed: (id, { state }: Seed) => from(id, state.sermons.data.items, state.home.data?.sermons),
  }),

  bulletinPage: 1,
  bulletins: query<Pageable<Bulletin>, { page: number }>({
    initialData: emptyPage(),
    queryFn: ({ page }) => api.findBulletins({ page, limit: 12 }),
    placeholderData: keepPreviousData,
  }),
  bulletin: query<Bulletin | null, string, Bulletin>({
    initialData: null,
    queryFn: (id) => api.findBulletin(id),
    seed: (id, { state }: Seed) => from(id, state.bulletins.data.items),
  }),

  newsArg: { category: '', page: 1 },
  news: query<Pageable<News>, ChurchState['newsArg']>({
    initialData: emptyPage(),
    queryFn: ({ category, page }) => api.findNews({ category }, { page, limit: 10 }),
    placeholderData: keepPreviousData,
  }),
  newsItem: query<News | null, string, News>({
    initialData: null,
    queryFn: (id) => api.findNewsItem(id),
    seed: (id, { state }: Seed) => from(id, state.news.data.items, state.home.data?.news),
  }),

  albumPage: 1,
  albums: query<Pageable<Album>, { page: number }>({
    initialData: emptyPage(),
    queryFn: ({ page }) => api.findAlbums({ page, limit: 12 }),
    placeholderData: keepPreviousData,
  }),
  album: query<Album | null, string, Album>({
    initialData: null,
    queryFn: (id) => api.findAlbum(id),
    seed: (id, { state }: Seed) => from(id, state.albums.data.items),
  }),
})
