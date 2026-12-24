import { adminChurch } from './api/admin-church'
import { adminContent } from './api/admin-content'
import { adminRequest, resetRequests } from './api/admin-request'
import type { MockInstance } from 'storybook/test'

/** 이야기마다 부른 기록과 바뀐 견본을 되돌린다. 기본 응답은 그대로 둔다. */
export function resetAdminMocks() {
  resetRequests()
  for (const api of [adminChurch, adminContent, adminRequest])
    for (const method of Object.values(api)) (method as unknown as MockInstance).mockClear()
}
