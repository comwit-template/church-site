import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-church'
import type { AdminChurchAPI } from '../../../src/services/admin/api/church'

export const adminChurch = {
  find: fn<AdminChurchAPI['find']>(async () => structuredClone(sampleData.church)),
  save: fn<AdminChurchAPI['save']>(async () => undefined),
} satisfies AdminChurchAPI
