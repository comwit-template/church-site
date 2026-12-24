'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { churchAction, pageRequest } from '@/server/church'
import { contents } from '@/server/church/content'
import type { PageRequest } from '@/server/repository/types'
import type { AdminContentAPI, ContentKind } from '../types'

const _findAll = ((kind: ContentKind, filter: { search: string }, pageable: PageRequest) =>
  churchAction(async () => {
    await requireAdmin()
    return contents[kind].findAll(filter, pageRequest.parse(pageable))
  })) as AdminContentAPI['findAll']

export const findAll = createAction(_findAll)
