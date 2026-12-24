import type { NewcomerInput, PrayerInput } from '@/lib/church'

export interface RequestAPI {
  /** 새가족 등록을 접수한다. 관리자만 볼 수 있다. */
  createNewcomer: (input: NewcomerInput) => Promise<void>
  /** 기도 요청을 접수한다. 관리자만 볼 수 있다. */
  createPrayer: (input: PrayerInput) => Promise<void>
}
