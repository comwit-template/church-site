'use client'

export * from './types'

import { create } from '@comwit/state'
import { browseActions } from './actions/browse'
import { church } from './model'
import type { ChurchActions, ChurchState } from './types'

export const useChurch = create<ChurchState, ChurchActions>(church, { actions: [browseActions] })
