'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { churchAction, presentChurch } from '@/server/church'
import { churchRepository } from '@/server/repository'
import type { AdminChurchAPI } from '../types'

const _find: AdminChurchAPI['find'] = () =>
  churchAction(async () => {
    await requireAdmin()
    return presentChurch(await churchRepository.find())
  })

export const find = createAction(_find)
