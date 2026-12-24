import { model } from '@comwit/state'
import type { RequestState } from './types'

export const request = model<RequestState>({ sending: false, error: null, sent: null })
