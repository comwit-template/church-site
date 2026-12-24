import { fn } from 'storybook/test'
import type { RequestAPI } from '../../../src/services/app/api/request'

export const request = {
  createNewcomer: fn<RequestAPI['createNewcomer']>(async () => undefined),
  createPrayer: fn<RequestAPI['createPrayer']>(async () => undefined),
} satisfies RequestAPI
