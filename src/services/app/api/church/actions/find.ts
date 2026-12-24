'use server'

import { createAction } from '@/lib/utils'
import { churchAction, presentChurch } from '@/server/church'
import { churchRepository } from '@/server/repository'
import type { ChurchAPI } from '../types'

const _find: ChurchAPI['find'] = () =>
  churchAction(async () => presentChurch(await churchRepository.find()))

export const find = createAction(_find)
