import { action } from '@comwit/state'
import { clearRequests, sampleRequest } from '@/lib/sample-church'
import { sampleSite } from '@/lib/site-mode'
import { request as liveRequest } from '@/services/app/api/request'
import { request } from '../model'
import type { RequestActions, RequestState } from '../types'

const api = sampleSite ? sampleRequest : liveRequest

export const sendActions = action<RequestActions>(({ state }) => {
  class SendActions {
    private model = state(request)

    sendNewcomer(input: Parameters<RequestActions['sendNewcomer']>[0]) {
      return this.send('newcomer', () => api.createNewcomer(input))
    }
    sendPrayer(input: Parameters<RequestActions['sendPrayer']>[0]) {
      return this.send('prayer', () => api.createPrayer(input))
    }
    reset() {
      if (sampleSite) clearRequests()
      this.model.sent = null
      this.model.error = null
    }

    private async send(kind: RequestState['sent'], work: () => Promise<void>) {
      if (this.model.sending) return
      this.model.sending = true
      this.model.error = null
      try {
        await work()
        this.model.sent = kind
      } catch (error) {
        this.model.error = error instanceof Error ? error.message : '보내지 못했어요. 잠시 후 다시 시도해 주세요.'
      } finally {
        this.model.sending = false
      }
    }
  }
  return new SendActions()
})
