'use server'

import { createAction } from '@/lib/utils'
import { churchAction, mapPage, pageRequest, presentAlbum, recordId } from '@/server/church'
import { albumRepository } from '@/server/repository'
import type { ChurchAPI } from '../types'

const _findAlbums: ChurchAPI['findAlbums'] = (pageable) =>
  churchAction(async () => mapPage(await albumRepository.findAll({}, pageRequest.parse(pageable)), presentAlbum))

const _findAlbum: ChurchAPI['findAlbum'] = (id) =>
  churchAction(async () => {
    if (!recordId.safeParse(id).success) return null
    const row = await albumRepository.findById(id)
    return row && presentAlbum(row)
  })

export const findAlbums = createAction(_findAlbums)
export const findAlbum = createAction(_findAlbum)
