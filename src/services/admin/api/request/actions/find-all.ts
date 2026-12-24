'use server'

import { z } from 'zod'
import { kstDateTime } from '@/lib/kst'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { churchAction, mapPage, pageRequest } from '@/server/church'
import { requestRepository } from '@/server/repository'
import type { AdminRequestAPI } from '../types'

const _findAll: AdminRequestAPI['findAll'] = (kind, pageable) =>
  churchAction(async () => {
    await requireAdmin()
    const filter = { kind: z.enum(['newcomer', 'prayer']).parse(kind) }
    const rows = await requestRepository.findAll(filter, pageRequest.parse(pageable))
    return mapPage(rows, ({ id, name, phone, choice, message, doneAt, createdAt }) => ({
      id,
      name,
      phone,
      choice,
      message,
      done: doneAt !== null,
      createdLabel: kstDateTime(createdAt),
    }))
  })

export const findAll = createAction(_findAll)
