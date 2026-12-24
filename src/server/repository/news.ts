import 'server-only'
import { and, count, desc, eq, isNull, like, or } from 'drizzle-orm'
import type { NewsInput } from '@/lib/church'
import { getDb } from '@/server/db'
import { news } from '@/server/db/schema'
import { uuid } from './id'
import { contains, toPage } from './page'
import type { PageRequest } from './types'

export type NewsRow = typeof news.$inferSelect

export async function findAll(filter: { search?: string; category?: string }, pageable: PageRequest) {
  const db = await getDb()
  const word = contains(filter.search)
  const where = and(
    isNull(news.deletedAt),
    filter.category ? eq(news.category, filter.category) : undefined,
    word ? or(like(news.title, word), like(news.body, word)) : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(news)
      .where(where)
      .orderBy(desc(news.pinned), desc(news.postedOn), desc(news.id))
      .limit(pageable.limit)
      .offset((pageable.page - 1) * pageable.limit),
    db.select({ total: count() }).from(news).where(where),
  ])
  return toPage(items, total, pageable)
}

export async function findById(id: string): Promise<NewsRow | null> {
  const db = await getDb()
  const [row] = await db.select().from(news).where(and(eq(news.id, id), isNull(news.deletedAt)))
  return row ?? null
}

const columns = (input: NewsInput) => ({ ...input, image: input.image && JSON.stringify(input.image) })

/** seedKey 는 견본을 옮길 때만 쓴다. 이미 있는 견본이면 아무것도 바꾸지 않고 null 을 돌려준다. */
export async function create(input: NewsInput, seedKey: string | null = null): Promise<NewsRow | null> {
  const db = await getDb()
  const now = new Date()
  const [row] = await db
    .insert(news)
    .values({ id: uuid(), ...columns(input), seedKey, createdAt: now, updatedAt: now })
    .onConflictDoNothing({ target: news.seedKey })
    .returning()
  return row ?? null
}

export async function update(id: string, input: NewsInput): Promise<NewsRow | null> {
  const db = await getDb()
  const [row] = await db
    .update(news)
    .set({ ...columns(input), updatedAt: new Date() })
    .where(and(eq(news.id, id), isNull(news.deletedAt)))
    .returning()
  return row ?? null
}

export async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(news).set({ deletedAt: new Date() }).where(eq(news.id, id))
}
