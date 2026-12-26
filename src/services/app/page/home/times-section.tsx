'use client'

import Link from 'next/link'
import { ChevronRightIcon } from '@comwit/ui/icons'
import type { News, ServiceTime } from '@/lib/church'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { ServiceTimes, container, sectionTitle } from '@/services/app/_components'

/** 맨 위에 둔 소식 한 줄을 예배 시간 옆에 놓는다. 첫 화면을 가리는 팝업 대신 쓴다. */
export function TimesSection({ services, notice }: { services: ServiceTime[]; notice: News | null }) {
  return (
    <section className={cn(container, 'grid gap-5 pt-5 pb-20 sm:pb-28 lg:grid-cols-[13rem_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:pt-3')}>
      <h2 className={sectionTitle}>이번 주 예배</h2>
      <ServiceTimes linkVisit services={services} className="lg:row-span-2 lg:gap-x-12" />
      {notice ? (
        <Link
          href={`/news/${notice.id}`}
          className={cn(
            'flex min-h-14 items-center justify-between gap-2 self-start rounded-control bg-primary-surface px-4 py-3 text-body font-semibold text-pretty text-primary-ink hover:underline',
            focusRing,
          )}
        >
          {notice.title}
          <ChevronRightIcon className="size-5 shrink-0" />
        </Link>
      ) : null}
    </section>
  )
}
