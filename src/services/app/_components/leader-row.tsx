import { cn } from '@/lib/utils'

/** 주보처럼 왼쪽 이름과 오른쪽 값을 점선으로 잇는 한 줄. */
export function LeaderRow({
  name,
  value,
  note,
  strong,
}: {
  name: React.ReactNode
  value: React.ReactNode
  note?: React.ReactNode
  strong?: boolean
}) {
  return (
    <li className={cn('relative flex min-h-12 items-baseline gap-3 py-2 text-body', strong && 'font-semibold text-primary')}>
      <span className={cn('min-w-0', strong ? 'font-bold' : 'font-medium')}>{name}</span>
      <span className="leader" aria-hidden="true" />
      <span className="shrink-0 text-right tabular-nums">
        {value}
        {note ? (
          <span className={cn('block text-label sm:ml-2.5 sm:inline', strong ? '' : 'text-muted-foreground')}>{note}</span>
        ) : null}
      </span>
    </li>
  )
}
