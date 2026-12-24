'use server'

import { createAction } from '@/lib/utils'
import { churchAction, mapPage, pageRequest, presentBulletin, recordId } from '@/server/church'
import { bulletinRepository } from '@/server/repository'
import type { ChurchAPI } from '../types'

const _findBulletins: ChurchAPI['findBulletins'] = (pageable) =>
  churchAction(async () => mapPage(await bulletinRepository.findAll({}, pageRequest.parse(pageable)), presentBulletin))

const _findBulletin: ChurchAPI['findBulletin'] = (id) =>
  churchAction(async () => {
    if (!recordId.safeParse(id).success) return null
    const row = await bulletinRepository.findById(id)
    return row && presentBulletin(row)
  })

export const findBulletins = createAction(_findBulletins)
export const findBulletin = createAction(_findBulletin)
