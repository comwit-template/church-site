'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { request } from './model'
import type { AdminRequestActions, AdminRequestState } from './types'

export const useAdminRequest = create<AdminRequestState, AdminRequestActions>(request, { actions: [manageActions] })
