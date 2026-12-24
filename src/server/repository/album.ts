import 'server-only'
import { and, count, desc, eq, isNull, like } from 'drizzle-orm'
import type { AlbumInput } from '@/lib/church'
import { getDb } from '@/server/db'
import { albums } from '@/server/db/schema'
import { uuid } from './id'
import { contains, toPage } from './page'
import type { PageRequest } from './types'

export type AlbumRow = typeof albums.$inferSelect

export async function findAll(filter: { search?: string }, pageable: PageRequest) {
  const db = await getDb()
  const word = contains(filter.search)
  const where = and(
    isNull(albums.deletedAt),
    word ? like(albums.title, word) : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(albums)
      .where(where)
      .orderBy(desc(albums.takenOn), desc(albums.id))
      .limit(pageable.limit)
      .offset((pageable.page - 1) * pageable.limit),
    db.select({ total: count() }).from(albums).where(where),
  ])
  return toPage(items, total, pageable)
}

export async function findById(id: string): Promise<AlbumRow | null> {
  const db = await getDb()
  const [row] = await db.select().from(albums).where(and(eq(albums.id, id), isNull(albums.deletedAt)))
  return row ?? null
}

const columns = (input: AlbumInput) => ({ ...input, photos: JSON.stringify(input.photos) })

/** seedKey 는 견본을 옮길 때만 쓴다. 이미 있는 견본이면 아무것도 바꾸지 않고 null 을 돌려준다. */
export async function create(input: AlbumInput, seedKey: string | null = null): Promise<AlbumRow | null> {
  const db = await getDb()
  const now = new Date()
  const [row] = await db
    .insert(albums)
    .values({ id: uuid(), ...columns(input), seedKey, createdAt: now, updatedAt: now })
    .onConflictDoNothing({ target: albums.seedKey })
    .returning()
  return row ?? null
}

export async function update(id: string, input: AlbumInput): Promise<AlbumRow | null> {
  const db = await getDb()
  const [row] = await db
    .update(albums)
    .set({ ...columns(input), updatedAt: new Date() })
    .where(and(eq(albums.id, id), isNull(albums.deletedAt)))
    .returning()
  return row ?? null
}

export async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(albums).set({ deletedAt: new Date() }).where(eq(albums.id, id))
}
