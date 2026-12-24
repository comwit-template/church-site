import { resolveActions } from '@/lib/utils'

export * from './types'

import { findAll } from './actions/find-all'
import { remove } from './actions/remove'
import { setDone } from './actions/set-done'

export const adminRequest = resolveActions({ findAll, setDone, remove })
