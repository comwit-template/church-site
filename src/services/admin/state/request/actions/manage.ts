import { action, OnError } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { popup } from '@/lib/popup'
import { adminRequest } from '@/services/admin/api/request'
import { request } from '../model'
import type { AdminRequestActions } from '../types'

const toastError = (error: unknown) => {
  toast.error(error instanceof Error ? error.message : '문제가 생겼어요. 다시 시도해 주세요.')
}

export const manageActions = action<AdminRequestActions>(({ state }) => {
  class ManageActions {
    private model = state(request)

    show(change: Parameters<AdminRequestActions['show']>[0]) {
      this.model.arg = { ...this.model.arg, page: 1, ...change }
    }

    @OnError(toastError)
    async setDone(id: string, done: boolean) {
      await adminRequest.setDone(id, done)
      await this.model.list.refetch()
    }

    @OnError(toastError)
    async remove(id: string) {
      const ok = await popup.confirm({ title: '완전히 지울까요?', description: '개인정보라 되돌릴 수 없게 지워요.', confirmText: '지우기', destructive: true })
      if (!ok) return
      await adminRequest.remove(id)
      await this.model.list.refetch()
    }
  }
  return new ManageActions()
})
