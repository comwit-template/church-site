import { cn } from '@/lib/utils'

/** 언덕 선. 사진이나 색 구역이 바탕으로 넘어가는 자리에 놓는다. 색은 text-* 로 정한다. */
export function Hill({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('block h-10 w-full fill-current sm:h-20', className)}
    >
      <path d="M0 90V64C210 20 470 0 760 8C1040 16 1270 46 1440 78V90Z" />
    </svg>
  )
}
