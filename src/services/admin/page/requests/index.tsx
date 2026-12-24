'use client'

import { InboxIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Label } from '@/lib/components/ui/label'
import { Pager } from '@/lib/components/ui/pager'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { AdminPage, AdminPageHeader, adminCard } from '@/services/admin/_components'
import { useAdminRequest, type RequestKind } from '@/services/admin/state/request'

const KINDS: { value: RequestKind; label: string }[] = [
  { value: 'newcomer', label: '새가족 등록' },
  { value: 'prayer', label: '기도 요청' },
]

export default function AdminRequests() {
  const request = useAdminRequest((state) => ({ arg: state.arg, list: state.list.load(state.arg), actions: state.actions }))
  const { items, page, totalPages } = request.list.data
  return (
    <AdminPage>
      <AdminPageHeader title="새가족·기도" description="종교가 드러나는 민감한 정보예요. 맡은 분만 보고, 안내를 마치면 지워 주세요." />
      <SegmentedControl aria-label="종류" options={KINDS} value={request.arg.kind} onValueChange={(kind) => request.actions.show({ kind })} />
      {request.list.isError ? <p role="alert" className="text-body text-destructive">{request.list.error}</p> : null}
      {!request.list.isSuccess && !request.list.isError ? <Skeleton className="h-40 w-full rounded-card" /> : null}
      {request.list.isSuccess && !items.length ? <EmptyState icon={<InboxIcon />} title="아직 들어온 것이 없어요" /> : null}
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className={cn(adminCard, 'p-5', item.done && 'bg-secondary')}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-title-md">
                  {item.name || '이름 없음'}
                  <span className="ml-3 text-body-sm font-normal text-muted-foreground">{item.choice}</span>
                </p>
                {item.phone ? <a href={`tel:${item.phone}`} className="mt-1 inline-block text-label font-semibold text-primary tabular-nums">{item.phone}</a> : null}
              </div>
              <p className="shrink-0 text-body-sm text-muted-foreground tabular-nums">{item.createdLabel}</p>
            </div>
            {item.message ? <p className="mt-3 text-body whitespace-pre-line">{item.message}</p> : null}
            <div className="mt-4 flex items-center justify-between">
              <Label className="flex min-h-11 items-center gap-3 text-label font-medium">
                <Checkbox checked={item.done} onCheckedChange={(done) => request.actions.setDone(item.id, done)} />
                안내를 마쳤어요
              </Label>
              <Button type="button" variant="ghost" className="h-11 text-muted-foreground" onClick={() => request.actions.remove(item.id)}>
                <Trash2Icon /> 완전히 지우기
              </Button>
            </div>
          </li>
        ))}
      </ul>
      <Pager page={page} totalPages={totalPages} onChange={(next) => request.actions.show({ page: next })} />
    </AdminPage>
  )
}
