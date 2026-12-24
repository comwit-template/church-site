'use client'

import type { ServiceTime } from '@/lib/church'
import { cn } from '@/lib/utils'
import { ServiceTimes, container, sectionTitle } from '@/services/app/_components'

export function TimesSection({ services }: { services: ServiceTime[] }) {
  return (
    <section className={cn(container, 'grid gap-6 pt-6 pb-20 sm:pb-28 lg:grid-cols-[11rem_1fr] lg:gap-10 lg:pt-3')}>
      <h2 className={sectionTitle}>이번 주 예배</h2>
      <ServiceTimes services={services} className="lg:gap-x-12" />
    </section>
  )
}
