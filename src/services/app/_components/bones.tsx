import { Skeleton } from '@/lib/components/ui/skeleton'
import { container } from './styles'
import { cn } from '@/lib/utils'

/** 안쪽 화면을 기다리는 동안의 자리. 제목, 큰 사진, 글 줄 순서가 실제 화면과 같다. */
export function PageBones() {
  return (
    <div className={cn(container, 'pt-10 pb-24 sm:pt-16')} aria-hidden="true">
      <Skeleton className="h-12 w-52 sm:h-14" />
      <Skeleton className="mt-10 aspect-[2/1] w-full rounded-card" />
      <Skeleton className="mt-8 h-6 w-2/3" />
      <Skeleton className="mt-4 h-6 w-1/2" />
    </div>
  )
}

/** 목록을 기다리는 동안의 자리 */
export function GridBones() {
  return (
    <div className={cn(container, 'grid gap-8 pb-24 sm:grid-cols-2 lg:grid-cols-3')} aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index}>
          <Skeleton className="aspect-[3/2] w-full rounded-card" />
          <Skeleton className="mt-4 h-6 w-3/4" />
        </div>
      ))}
    </div>
  )
}
