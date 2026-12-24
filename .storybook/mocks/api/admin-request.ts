import { fn } from 'storybook/test'
import type { AdminRequestAPI, RequestKind, RequestView } from '../../../src/services/admin/api/request'

const fixtures: Record<RequestKind, RequestView[]> = {
  newcomer: [
    { id: 'n2', name: '김하늘', phone: '000-0000-0000', choice: '아이와 가요', message: '다섯 살 아이와 함께 가요. 유치부 예배가 궁금해요.', done: false, createdLabel: '2026.12.22 14:10' },
    { id: 'n1', name: '박새봄', phone: '000-0000-0000', choice: '혼자 가요', message: '', done: true, createdLabel: '2026.12.18 09:32' },
  ],
  prayer: [{ id: 'p1', name: '', phone: '', choice: '목회자만', message: '새 일터에서 잘 적응하도록 기도해 주세요.', done: false, createdLabel: '2026.12.21 20:05' }],
}
let kept = structuredClone(fixtures)
export const resetRequests = () => {
  kept = structuredClone(fixtures)
}

export const adminRequest = {
  findAll: fn<AdminRequestAPI['findAll']>(async (kind, { page, limit }) => ({ items: structuredClone(kept[kind]), total: kept[kind].length, page, limit, totalPages: 1 })),
  setDone: fn<AdminRequestAPI['setDone']>(async (id, done) => {
    for (const item of Object.values(kept).flat()) if (item.id === id) item.done = done
  }),
  remove: fn<AdminRequestAPI['remove']>(async (id) => {
    kept = { newcomer: kept.newcomer.filter((item) => item.id !== id), prayer: kept.prayer.filter((item) => item.id !== id) }
  }),
} satisfies AdminRequestAPI
