'use server'

import { createAction } from '@/lib/utils'
import { churchSchema } from '@/lib/church'
import { requireAdmin } from '@/server/auth'
import { churchAction } from '@/server/church'
import { assertUploaded } from '@/server/church/content'
import { churchRepository } from '@/server/repository'
import type { AdminChurchAPI } from '../types'

const _save: AdminChurchAPI['save'] = (input) =>
  churchAction(async () => {
    await requireAdmin()
    const church = churchSchema.parse(input)
    assertUploaded(church)
    await churchRepository.save(church)
  })

export const save = createAction(_save)
