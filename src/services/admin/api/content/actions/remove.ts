'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { churchAction, recordId } from '@/server/church'
import { contents } from '@/server/church/content'
import type { AdminContentAPI } from '../types'

const _remove: AdminContentAPI['remove'] = (kind, id) =>
  churchAction(async () => {
    await requireAdmin()
    await contents[kind].remove(recordId.parse(id))
  })

export const remove = createAction(_remove)
