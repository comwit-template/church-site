'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { churchAction, recordId } from '@/server/church'
import { requestRepository } from '@/server/repository'
import type { AdminRequestAPI } from '../types'

const _remove: AdminRequestAPI['remove'] = (id) =>
  churchAction(async () => {
    await requireAdmin()
    await requestRepository.remove(recordId.parse(id))
  })

export const remove = createAction(_remove)
