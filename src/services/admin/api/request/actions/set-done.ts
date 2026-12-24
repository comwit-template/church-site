'use server'

import { z } from 'zod'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { churchAction, recordId } from '@/server/church'
import { requestRepository } from '@/server/repository'
import type { AdminRequestAPI } from '../types'

const _setDone: AdminRequestAPI['setDone'] = (id, done) =>
  churchAction(async () => {
    await requireAdmin()
    await requestRepository.setDone(recordId.parse(id), z.boolean().parse(done))
  })

export const setDone = createAction(_setDone)
