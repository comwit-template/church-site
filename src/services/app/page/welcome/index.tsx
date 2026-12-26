'use client'

import { firstVisit } from '@/lib/church'
import Link from 'next/link'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/lib/components/ui/accordion'
import { Button } from '@/lib/components/ui/button'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { LeaderRow, PageTitle, Photo, ServiceTimes, bigButton, container, sectionTitle } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function Welcome() {
  const church = useChurch((state) => ({ info: state.info.suspend() }))
  const info = church.info.data
  if (!info) return null
  const visit = firstVisit(info.services)
  const { pastor } = info
  const showPortrait = sampleSite || !!pastor.image
  const portraitClass = 'aspect-[4/5] w-full rounded-card'
  const rows = visit ? [
    { title: '추천 예배', text: `${visit.worship} · ${visit.service.place}` },
    { title: '도착 시간', text: `${visit.arrival}까지` },
    ...info.visit.firstDay,
  ] : info.visit.firstDay
  return (
    <>
      <PageTitle title="첫 방문 안내" />
      <section className={cn(container, 'grid items-center gap-9 lg:grid-cols-[1fr_1.12fr] lg:gap-16')}>
        <div>
          <dl className="divide-y divide-border border-y border-border">
            {rows.map((row) => (
              <div key={row.title} className="py-2.5 sm:py-3">
                <dt className="text-label font-semibold text-primary">{row.title}</dt>
                <dd className="mt-0.5 text-body text-pretty">{row.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-body">새가족 등록 없이도 예배드릴 수 있습니다.</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button asChild className={bigButton}>
              <Link href="/location">오시는 길</Link>
            </Button>
            <Button asChild variant="outline" className={cn(bigButton, 'bg-card')}>
              <Link href="/welcome/register">새가족 등록</Link>
            </Button>
          </div>
        </div>
        <Photo image={info.visit.image} alt="교회 문 앞에서 반갑게 맞는 사람들" eager sizes="(max-width: 1024px) 100vw, 620px" className="aspect-[3/2] w-full rounded-card" />
      </section>

      <section className={cn(container, 'grid gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-24')}>
        <div>
          <h2 className={sectionTitle}>주일 예배 순서</h2>
          <ul className="mt-6">
            {info.worship.order.map((step) => (
              <LeaderRow key={step.name} name={step.name} value={step.note} />
            ))}
          </ul>
        </div>
        <div>
          <h2 className={sectionTitle}>자주 묻는 질문</h2>
          <Accordion type="single" collapsible defaultValue="0" className="mt-6">
            {info.visit.guides.map((guide, index) => (
              <AccordionItem key={guide.title} value={String(index)}>
                <AccordionTrigger className="min-h-16 text-left text-title-lg">{guide.title}</AccordionTrigger>
                <AccordionContent className="pb-5 text-body text-soft-foreground">{guide.text}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {sampleSite || (pastor.name && pastor.message) ? (
        <section className="bg-secondary py-16 sm:py-24">
          <div className={cn(container, 'grid items-center gap-5 md:gap-16', showPortrait && 'grid-cols-[min(40%,168px)_minmax(0,1fr)] md:grid-cols-[minmax(0,20rem)_1fr]')}>
            {pastor.image ? (
              <Photo image={pastor.image} alt={pastor.name || '담임목사'} sizes="(min-width: 768px) 320px, 168px" className={cn(portraitClass, 'h-auto object-top')} />
            ) : sampleSite ? (
              <div aria-hidden="true" className={cn(portraitClass, 'border border-foreground/15 bg-background/50 bg-[linear-gradient(to_top_right,transparent_calc(50%-0.5px),var(--border)_50%,transparent_calc(50%+0.5px))]')} />
            ) : null}
            <div>
              <div className={cn('font-serif text-[1.625rem] leading-relaxed font-bold text-pretty sm:text-[2.125rem]', showPortrait && 'max-sm:text-xl')}>
                {pastor.message ? <blockquote>{pastor.message}</blockquote> : <p className="whitespace-pre-line">{info.welcome.title}</p>}
              </div>
              <p className="mt-6 text-body font-semibold">{pastor.name || '담임목사'}</p>
            </div>
          </div>
        </section>
      ) : null}

      <section className={cn(container, 'py-16 sm:py-24')}>
        <h2 className={sectionTitle}>전체 예배 시간</h2>
        <ServiceTimes services={info.services} className="mt-8" />
      </section>
    </>
  )
}
