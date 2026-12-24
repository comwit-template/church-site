import { action } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { adminChurch } from '@/services/admin/api/church'
import { church } from '../model'
import type { AdminChurchActions } from '../types'

export const saveActions = action<AdminChurchActions>(({ state }) => {
  class SaveActions {
    private model = state(church)

    async save(input: Parameters<AdminChurchActions['save']>[0]) {
      if (this.model.saving) return
      this.model.saving = true
      try {
        await adminChurch.save(input)
        this.model.info.set(input)
        toast.success('저장했어요. 사이트에 바로 보여요.')
      } catch (error) {
        toast.error(error instanceof Error ? error.message : '저장하지 못했어요. 다시 시도해 주세요.')
      } finally {
        this.model.saving = false
      }
    }
  }
  return new SaveActions()
})
