import 'server-only'
import type { z } from 'zod'
import { albumSchema, bulletinSchema, newsSchema, sermonSchema } from '@/lib/church'
import { ActionError } from '@/lib/utils'
import { config } from '@/server/config'
import { albumRepository, bulletinRepository, newsRepository, sermonRepository } from '@/server/repository'
import type { PageRequest, Pageable } from '@/server/repository/types'
import { mapPage, presentAlbum, presentBulletin, presentNews, presentSermon } from '.'

/** 올린 파일만 저장한다. 다른 사이트의 사진 주소는 받지 않는다. */
export function assertUploaded(value: unknown): void {
  if (Array.isArray(value)) return value.forEach(assertUploaded)
  if (!value || typeof value !== 'object') return
  const base = config.COMWIT_STORAGE_PUBLIC_BASE_URL?.replace(/\/$/, '')
  for (const [key, child] of Object.entries(value)) {
    if ((key === 'url' || key === 'thumb') && typeof child === 'string') {
      if (!base || !child.startsWith(`${base}/`))
        throw new ActionError('올린 파일만 쓸 수 있어요. 파일을 다시 올려 주세요.')
    } else assertUploaded(child)
  }
}

type Store<Row, Input> = {
  findAll(filter: { search?: string }, pageable: PageRequest): Promise<Pageable<Row>>
  create(input: Input): Promise<Row | null>
  update(id: string, input: Input): Promise<Row | null>
  remove(id: string): Promise<void>
}

function editable<Row, Input, View>(schema: z.ZodType<Input>, store: Store<Row, Input>, present: (row: Row) => View) {
  return {
    findAll: async (filter: { search: string }, pageable: PageRequest) =>
      mapPage(await store.findAll(filter, pageable), present),
    async save(id: string | null, input: unknown) {
      const content = schema.parse(input)
      assertUploaded(content)
      const saved = id ? await store.update(id, content) : await store.create(content)
      if (!saved) throw new ActionError('이미 지워진 내용이에요. 목록을 새로 열어 주세요.')
    },
    remove: store.remove,
  }
}

export const contents = {
  sermon: editable(sermonSchema, sermonRepository, presentSermon),
  bulletin: editable(bulletinSchema, bulletinRepository, presentBulletin),
  news: editable(newsSchema, newsRepository, presentNews),
  album: editable(albumSchema, albumRepository, presentAlbum),
}
