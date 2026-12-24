import 'server-only'
import { and, count, desc, eq } from 'drizzle-orm'
import { getDb } from '@/server/db'
import { requests } from '@/server/db/schema'
import { uuid } from './id'
import { toPage } from './page'
import type { PageRequest } from './types'

export type RequestRow = typeof requests.$inferSelect
export type RequestKind = RequestRow['kind']

export async function findAll(filter: { kind: RequestKind }, pageable: PageRequest) {
  const db = await getDb()
  const where = and(eq(requests.kind, filter.kind))
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(requests)
      .where(where)
      .orderBy(desc(requests.createdAt), desc(requests.id))
      .limit(pageable.limit)
      .offset((pageable.page - 1) * pageable.limit),
    db.select({ total: count() }).from(requests).where(where),
  ])
  return toPage(items, total, pageable)
}

export async function create(
  data: Pick<RequestRow, 'kind' | 'name' | 'phone' | 'choice' | 'message'>,
): Promise<void> {
  const db = await getDb()
  const now = new Date()
  await db.insert(requests).values({ id: uuid(), ...data, consentedAt: now, createdAt: now, updatedAt: now })
}

export async function setDone(id: string, done: boolean): Promise<void> {
  const db = await getDb()
  const now = new Date()
  await db
    .update(requests)
    .set({ doneAt: done ? now : null, updatedAt: now })
    .where(eq(requests.id, id))
}

/** 민감정보라 삭제 표시로 남기지 않고 줄을 지운다. */
export async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.delete(requests).where(eq(requests.id, id))
}
