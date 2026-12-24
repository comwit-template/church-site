'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { churchAction, recordId } from '@/server/church'
import { contents } from '@/server/church/content'
import type { AdminContentAPI, ContentKind } from '../types'

const _save = ((kind: ContentKind, id: string | null, input: unknown) =>
  churchAction(async () => {
    await requireAdmin()
    await contents[kind].save(recordId.nullable().parse(id), input)
  })) as AdminContentAPI['save']

export const save = createAction(_save)
