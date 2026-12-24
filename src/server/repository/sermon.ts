import 'server-only'
import { and, count, desc, eq, isNull, like, or } from 'drizzle-orm'
import type { SermonInput } from '@/lib/church'
import { getDb } from '@/server/db'
import { sermons } from '@/server/db/schema'
import { uuid } from './id'
import { contains, toPage } from './page'
import type { PageRequest } from './types'

export type SermonRow = typeof sermons.$inferSelect

export async function findAll(filter: { search?: string; service?: string }, pageable: PageRequest) {
  const db = await getDb()
  const word = contains(filter.search)
  const where = and(
    isNull(sermons.deletedAt),
    filter.service ? eq(sermons.service, filter.service) : undefined,
    word ? or(like(sermons.title, word), like(sermons.scripture, word), like(sermons.preacher, word)) : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(sermons)
      .where(where)
      .orderBy(desc(sermons.preachedOn), desc(sermons.id))
      .limit(pageable.limit)
      .offset((pageable.page - 1) * pageable.limit),
    db.select({ total: count() }).from(sermons).where(where),
  ])
  return toPage(items, total, pageable)
}

export async function findById(id: string): Promise<SermonRow | null> {
  const db = await getDb()
  const [row] = await db.select().from(sermons).where(and(eq(sermons.id, id), isNull(sermons.deletedAt)))
  return row ?? null
}

const columns = (input: SermonInput) => ({ ...input, image: JSON.stringify(input.image) })

/** seedKey 는 견본을 옮길 때만 쓴다. 이미 있는 견본이면 아무것도 바꾸지 않고 null 을 돌려준다. */
export async function create(input: SermonInput, seedKey: string | null = null): Promise<SermonRow | null> {
  const db = await getDb()
  const now = new Date()
  const [row] = await db
    .insert(sermons)
    .values({ id: uuid(), ...columns(input), seedKey, createdAt: now, updatedAt: now })
    .onConflictDoNothing({ target: sermons.seedKey })
    .returning()
  return row ?? null
}

export async function update(id: string, input: SermonInput): Promise<SermonRow | null> {
  const db = await getDb()
  const [row] = await db
    .update(sermons)
    .set({ ...columns(input), updatedAt: new Date() })
    .where(and(eq(sermons.id, id), isNull(sermons.deletedAt)))
    .returning()
  return row ?? null
}

export async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(sermons).set({ deletedAt: new Date() }).where(eq(sermons.id, id))
}
