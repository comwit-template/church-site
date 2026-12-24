import { resolveActions } from '@/lib/utils'

export * from './types'

import { createNewcomer } from './actions/create-newcomer'
import { createPrayer } from './actions/create-prayer'

export const request = resolveActions({ createNewcomer, createPrayer })
