'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { SERVICE_GROUPS, daysLabel, nextServiceIndex, timeLabel, type ServiceTime } from '@/lib/church'
import { cn } from '@/lib/utils'
import { LeaderRow } from './leader-row'

const everyMinute = (update: () => void) => {
  const timer = setInterval(update, 60_000)
  return () => clearInterval(timer)
}

/** 예배 시간표. 지금부터 가장 먼저 있는 예배를 짚어 준다. */
export function ServiceTimes({ services, className, linkVisit = false }: { services: ServiceTime[]; className?: string; linkVisit?: boolean }) {
  // 서버는 지금 시각을 모르므로 화면이 켜진 뒤에만 표시한다.
  const minute = useSyncExternalStore(everyMinute, () => Math.floor(Date.now() / 60_000), () => null)
  const next = minute === null ? -1 : nextServiceIndex(services, new Date(minute * 60_000))

  return (
    <div className={cn('grid gap-x-16 gap-y-6 md:grid-cols-2', className)}>
      {SERVICE_GROUPS.map((group) => {
        const rows = services.flatMap((service, index) => (service.group === group ? [{ service, index }] : []))
        if (!rows.length) return null
        return (
          <div key={group}>
            <h3 className="border-b-2 border-foreground pb-2 text-title-lg">{group}</h3>
            <ul className="divide-y divide-border">
              {rows.map(({ service, index }) => (
                <LeaderRow
                  key={index}
                  strong={index === next}
                  name={
                    <>
                      {linkVisit && service.visitArrival ? (
                        <Link href="/welcome" className="text-primary underline underline-offset-4 after:absolute after:inset-0">{service.name}</Link>
                      ) : service.name}
                      {index === next ? <span className="ml-2 inline-block text-label font-semibold">다음 예배</span> : null}
                    </>
                  }
                  value={`${group === '주일' ? '' : `${daysLabel(service.days)} `}${timeLabel(service.time)}`}
                  note={service.place}
                />
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
