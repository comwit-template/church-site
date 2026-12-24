'use server'

import { createAction } from '@/lib/utils'
import { newcomerSchema } from '@/lib/church'
import { churchAction } from '@/server/church'
import { requestRepository } from '@/server/repository'
import type { RequestAPI } from '../types'

const _createNewcomer: RequestAPI['createNewcomer'] = (input) =>
  churchAction(async () => {
    const { name, phone, company, message } = newcomerSchema.parse(input)
    await requestRepository.create({ kind: 'newcomer', name, phone, choice: company, message })
  })

export const createNewcomer = createAction(_createNewcomer)
