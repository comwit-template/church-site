'use server'

import { createAction } from '@/lib/utils'
import { prayerSchema } from '@/lib/church'
import { churchAction } from '@/server/church'
import { requestRepository } from '@/server/repository'
import type { RequestAPI } from '../types'

const _createPrayer: RequestAPI['createPrayer'] = (input) =>
  churchAction(async () => {
    const { name, content, scope } = prayerSchema.parse(input)
    await requestRepository.create({ kind: 'prayer', name, phone: '', choice: scope, message: content })
  })

export const createPrayer = createAction(_createPrayer)
