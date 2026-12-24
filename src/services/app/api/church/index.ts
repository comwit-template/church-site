import { resolveActions } from '@/lib/utils'

export * from './types'

import { find } from './actions/find'
import { findHome } from './actions/find-home'
import { findSermon, findSermons } from './actions/sermons'
import { findBulletin, findBulletins } from './actions/bulletins'
import { findNews, findNewsItem } from './actions/news'
import { findAlbum, findAlbums } from './actions/albums'

export const church = resolveActions({
  find,
  findHome,
  findSermons,
  findSermon,
  findBulletins,
  findBulletin,
  findNews,
  findNewsItem,
  findAlbums,
  findAlbum,
})
