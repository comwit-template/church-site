'use client'

export * from './types'

import { create } from '@comwit/state'
import { saveActions } from './actions/save'
import { church } from './model'
import type { AdminChurchActions, AdminChurchState } from './types'

export const useAdminChurch = create<AdminChurchState, AdminChurchActions>(church, { actions: [saveActions] })
