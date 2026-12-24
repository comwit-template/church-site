import type { NewcomerInput, PrayerInput } from '@/lib/church'

export type RequestState = {
  sending: boolean
  error: string | null
  /** 접수를 마친 화면을 보여 줄 종류 */
  sent: 'newcomer' | 'prayer' | null
}

export type RequestActions = {
  sendNewcomer(input: NewcomerInput): Promise<void>
  sendPrayer(input: PrayerInput): Promise<void>
  /** 다시 쓰기. 견본에서는 이 브라우저에 남은 내용도 지운다. */
  reset(): void
}
