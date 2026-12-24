import 'server-only'
import { eq } from 'drizzle-orm'
import type { Church } from '@/lib/church'
import { getDb } from '@/server/db'
import { churchSettings } from '@/server/db/schema'
import { uuid } from './id'

const SLUG = 'church'

/** 저장된 교회 정보 JSON. 아직 없으면 null. */
export async function find(): Promise<string | null> {
  const db = await getDb()
  const [row] = await db.select().from(churchSettings).where(eq(churchSettings.slug, SLUG))
  return row?.content ?? null
}

export async function save(church: Church): Promise<void> {
  const db = await getDb()
  const now = new Date()
  const content = JSON.stringify(church)
  await db
    .insert(churchSettings)
    .values({ id: uuid(), slug: SLUG, content, createdAt: now, updatedAt: now })
    .onConflictDoUpdate({ target: churchSettings.slug, set: { content, updatedAt: now } })
}
