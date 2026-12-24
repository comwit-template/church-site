'use server'

import { createAction } from '@/lib/utils'
import { churchAction, mapPage, pageRequest, presentSermon, recordId } from '@/server/church'
import { sermonRepository } from '@/server/repository'
import type { ChurchAPI } from '../types'

const _findSermons: ChurchAPI['findSermons'] = (filter, pageable) =>
  churchAction(async () => mapPage(await sermonRepository.findAll(filter, pageRequest.parse(pageable)), presentSermon))

const _findSermon: ChurchAPI['findSermon'] = (id) =>
  churchAction(async () => {
    if (!recordId.safeParse(id).success) return null
    const row = await sermonRepository.findById(id)
    return row && presentSermon(row)
  })

export const findSermons = createAction(_findSermons)
export const findSermon = createAction(_findSermon)
