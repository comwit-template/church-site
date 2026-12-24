import 'server-only'
import { z } from 'zod'
import {
  churchSchema,
  dayLabel,
  type Album,
  type Bulletin,
  type Church,
  type News,
  type Sermon,
} from '@/lib/church'
import { ActionError } from '@/lib/utils'
import type { AlbumRow } from '@/server/repository/album'
import type { BulletinRow } from '@/server/repository/bulletin'
import type { NewsRow } from '@/server/repository/news'
import type { SermonRow } from '@/server/repository/sermon'
import type { Pageable } from '@/server/repository/types'

const image = (value: string) => JSON.parse(value) as Sermon['image']

export const presentSermon = ({ id, title, scripture, preacher, service, preachedOn, youtubeUrl, summary, ...row }: SermonRow): Sermon => ({
  id, title, scripture, preacher, preachedOn, youtubeUrl, summary,
  service: service as Sermon['service'],
  image: image(row.image),
  dateLabel: dayLabel(preachedOn),
})

export const presentBulletin = ({ id, title, issuedOn, pages, file }: BulletinRow): Bulletin => ({
  id, title, issuedOn,
  pages: JSON.parse(pages) as Bulletin['pages'],
  file: file ? (JSON.parse(file) as Bulletin['file']) : null,
  dateLabel: dayLabel(issuedOn),
})

export const presentNews = ({ id, title, category, body, postedOn, pinned, ...row }: NewsRow): News => ({
  id, title, body, postedOn, pinned,
  category: category as News['category'],
  image: row.image ? image(row.image) : null,
  dateLabel: dayLabel(postedOn),
})

export const presentAlbum = ({ id, title, takenOn, photos }: AlbumRow): Album => ({
  id, title, takenOn,
  photos: JSON.parse(photos) as Album['photos'],
  dateLabel: dayLabel(takenOn),
})

export function presentChurch(content: string | null): Church {
  if (!content) throw new ActionError('교회 정보가 아직 없어요. 견본을 먼저 옮겨 주세요.')
  return churchSchema.parse(JSON.parse(content))
}

export const mapPage = <T, U>(page: Pageable<T>, present: (item: T) => U): Pageable<U> => ({
  ...page,
  items: page.items.map(present),
})

export const pageRequest = z.object({
  page: z.number().int().min(1).max(10000),
  limit: z.number().int().min(1).max(50),
})
export const recordId = z.uuid()

/** 입력 오류는 사람이 읽는 말로, 나머지 오류는 내용을 숨기고 돌려준다. SQL 오류에는 보낸 내용이 섞일 수 있다. */
export async function churchAction<T>(work: () => Promise<T>): Promise<T> {
  try {
    return await work()
  } catch (error) {
    if (error instanceof ActionError) throw error
    if (error instanceof z.ZodError)
      throw new ActionError(error.issues[0]?.message ?? '입력한 내용을 확인해 주세요.')
    throw new ActionError('요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.')
  }
}
