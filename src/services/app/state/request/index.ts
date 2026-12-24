'use client'

export * from './types'

import { create } from '@comwit/state'
import { sendActions } from './actions/send'
import { request } from './model'
import type { RequestActions, RequestState } from './types'

export const useRequest = create<RequestState, RequestActions>(request, { actions: [sendActions] })
