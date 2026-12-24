import { keepPreviousData, model, query } from '@comwit/state'
import { emptyPage } from '@/lib/church'
import { adminContent } from '@/services/admin/api/content'
import type { Pageable } from '@/server/repository/types'
import type { AdminContentState, ContentKind, ContentMap, ListArg } from './types'

const list = <K extends ContentKind>(kind: K) =>
  query<Pageable<ContentMap[K]['view']>, ListArg>({
    initialData: emptyPage(),
    queryFn: ({ search, page }) => adminContent.findAll(kind, { search }, { page, limit: 10 }),
    placeholderData: keepPreviousData,
  })

const first: ListArg = { search: '', page: 1 }

export const content = model<AdminContentState>({
  sermon: list('sermon'),
  bulletin: list('bulletin'),
  news: list('news'),
  album: list('album'),
  args: { sermon: first, bulletin: first, news: first, album: first },
  saving: false,
})
