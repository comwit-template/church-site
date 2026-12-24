import 'server-only'
import { and, count, desc, eq, isNull, like } from 'drizzle-orm'
import type { BulletinInput } from '@/lib/church'
import { getDb } from '@/server/db'
import { bulletins } from '@/server/db/schema'
import { uuid } from './id'
import { contains, toPage } from './page'
import type { PageRequest } from './types'

export type BulletinRow = typeof bulletins.$inferSelect

export async function findAll(filter: { search?: string }, pageable: PageRequest) {
  const db = await getDb()
  const word = contains(filter.search)
  const where = and(
    isNull(bulletins.deletedAt),
    word ? like(bulletins.title, word) : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(bulletins)
      .where(where)
      .orderBy(desc(bulletins.issuedOn), desc(bulletins.id))
      .limit(pageable.limit)
      .offset((pageable.page - 1) * pageable.limit),
    db.select({ total: count() }).from(bulletins).where(where),
  ])
  return toPage(items, total, pageable)
}

export async function findById(id: string): Promise<BulletinRow | null> {
  const db = await getDb()
  const [row] = await db.select().from(bulletins).where(and(eq(bulletins.id, id), isNull(bulletins.deletedAt)))
  return row ?? null
}

const columns = (input: BulletinInput) => ({
  ...input,
  pages: JSON.stringify(input.pages),
  file: input.file && JSON.stringify(input.file),
})

/** seedKey 는 견본을 옮길 때만 쓴다. 이미 있는 견본이면 아무것도 바꾸지 않고 null 을 돌려준다. */
export async function create(input: BulletinInput, seedKey: string | null = null): Promise<BulletinRow | null> {
  const db = await getDb()
  const now = new Date()
  const [row] = await db
    .insert(bulletins)
    .values({ id: uuid(), ...columns(input), seedKey, createdAt: now, updatedAt: now })
    .onConflictDoNothing({ target: bulletins.seedKey })
    .returning()
  return row ?? null
}

export async function update(id: string, input: BulletinInput): Promise<BulletinRow | null> {
  const db = await getDb()
  const [row] = await db
    .update(bulletins)
    .set({ ...columns(input), updatedAt: new Date() })
    .where(and(eq(bulletins.id, id), isNull(bulletins.deletedAt)))
    .returning()
  return row ?? null
}

export async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(bulletins).set({ deletedAt: new Date() }).where(eq(bulletins.id, id))
}
