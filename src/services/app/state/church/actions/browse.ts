import { action } from '@comwit/state'
import { church } from '../model'
import type { ChurchActions } from '../types'

export const browseActions = action<ChurchActions>(({ state }) => {
  class BrowseActions {
    private model = state(church)

    findSermons(change: Parameters<ChurchActions['findSermons']>[0]) {
      this.model.sermonArg = { ...this.model.sermonArg, page: 1, ...change }
    }
    setBulletinPage(page: number) {
      this.model.bulletinPage = page
    }
    findNews(change: Parameters<ChurchActions['findNews']>[0]) {
      this.model.newsArg = { ...this.model.newsArg, page: 1, ...change }
    }
    setAlbumPage(page: number) {
      this.model.albumPage = page
    }
  }
  return new BrowseActions()
})
