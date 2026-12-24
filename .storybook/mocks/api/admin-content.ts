import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-church'
import type { AdminContentAPI, ContentKind } from '../../../src/services/admin/api/content'

const items = { sermon: sampleData.sermons, bulletin: sampleData.bulletins, news: sampleData.news, album: sampleData.albums }

const findAll = async (kind: ContentKind, { search }: { search: string }, { page, limit }: { page: number; limit: number }) => {
  const found = items[kind].filter((item) => item.title.includes(search))
  return { items: found.slice((page - 1) * limit, page * limit), total: found.length, page, limit, totalPages: Math.ceil(found.length / limit) }
}

export const adminContent = {
  findAll: fn(findAll) as unknown as AdminContentAPI['findAll'],
  save: fn(async () => undefined) as unknown as AdminContentAPI['save'],
  remove: fn<AdminContentAPI['remove']>(async () => undefined),
} satisfies AdminContentAPI
