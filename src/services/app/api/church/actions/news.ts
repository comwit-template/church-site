'use server'

import { createAction } from '@/lib/utils'
import { churchAction, mapPage, pageRequest, presentNews, recordId } from '@/server/church'
import { newsRepository } from '@/server/repository'
import type { ChurchAPI } from '../types'

const _findNews: ChurchAPI['findNews'] = (filter, pageable) =>
  churchAction(async () => mapPage(await newsRepository.findAll(filter, pageRequest.parse(pageable)), presentNews))

const _findNewsItem: ChurchAPI['findNewsItem'] = (id) =>
  churchAction(async () => {
    if (!recordId.safeParse(id).success) return null
    const row = await newsRepository.findById(id)
    return row && presentNews(row)
  })

export const findNews = createAction(_findNews)
export const findNewsItem = createAction(_findNewsItem)
