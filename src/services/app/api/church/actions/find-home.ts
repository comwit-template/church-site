'use server'

import { createAction } from '@/lib/utils'
import { homePhotos } from '@/lib/church'
import { churchAction, presentAlbum, presentBulletin, presentNews, presentSermon } from '@/server/church'
import { albumRepository, bulletinRepository, newsRepository, sermonRepository } from '@/server/repository'
import type { ChurchAPI } from '../types'

const _findHome: ChurchAPI['findHome'] = () =>
  churchAction(async () => {
    const [sermons, bulletins, news, albums] = await Promise.all([
      sermonRepository.findAll({}, { page: 1, limit: 4 }),
      bulletinRepository.findAll({}, { page: 1, limit: 1 }),
      newsRepository.findAll({}, { page: 1, limit: 4 }),
      albumRepository.findAll({}, { page: 1, limit: 6 }),
    ])
    return {
      sermons: sermons.items.map(presentSermon),
      bulletin: bulletins.items.map(presentBulletin)[0] ?? null,
      news: news.items.map(presentNews),
      photos: homePhotos(albums.items.map(presentAlbum)),
    }
  })

export const findHome = createAction(_findHome)
