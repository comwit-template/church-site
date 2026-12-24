'use client'

import Link from 'next/link'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/lib/components/ui/accordion'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { LeaderRow, PageTitle, Photo, ServiceTimes, bigButton, container, sectionTitle } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function Welcome() {
  const church = useChurch((state) => ({ info: state.info.suspend() }))
  const info = church.info.data
  if (!info) return null
  return (
    <>
      <PageTitle title="처음 오신 분" />
      <section className={cn(container, 'grid items-center gap-9 lg:grid-cols-[1.25fr_1fr] lg:gap-16')}>
        <Photo image={info.visit.image} alt="교회 문 앞에서 반갑게 맞는 사람들" eager sizes="(max-width: 1024px) 100vw, 620px" className="aspect-[3/2] w-full rounded-card" />
        <div>
          <h2 className={sectionTitle}>처음 오시는 날</h2>
          <dl className="mt-5 divide-y divide-border border-y border-border">
            {info.visit.firstDay.map((row) => (
              <div key={row.title} className="py-4">
                <dt className="text-label font-semibold text-primary">{row.title}</dt>
                <dd className="mt-0.5 text-title-lg text-pretty">{row.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={cn(container, 'grid gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-24')}>
        <div>
          <h2 className={sectionTitle}>예배는 이렇게 흘러가요</h2>
          <ul className="mt-6">
            {info.worship.order.map((step) => (
              <LeaderRow key={step.name} name={step.name} value={step.note} />
            ))}
          </ul>
        </div>
        <div>
          <h2 className={sectionTitle}>오시기 전에 궁금한 것</h2>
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

      <section className="bg-secondary py-16 sm:py-24">
        <div className={cn(container, 'grid items-center gap-10 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16')}>
          <Photo image={info.pastor.image} alt={info.pastor.name} sizes="(max-width: 768px) 100vw, 320px" className="aspect-[4/5] w-full rounded-card object-top" />
          <div>
            <blockquote className="font-serif text-[1.625rem] leading-relaxed font-bold text-pretty sm:text-[2.125rem]">{info.pastor.message}</blockquote>
            <p className="mt-6 text-body font-semibold">{info.pastor.name}</p>
          </div>
        </div>
      </section>

      <section className={cn(container, 'py-16 sm:py-24')}>
        <h2 className={sectionTitle}>언제 오시면 좋을까요</h2>
        <ServiceTimes services={info.services} className="mt-8" />
        <div className="mt-14 flex flex-wrap items-center gap-3">
          <Button asChild className={bigButton}>
            <Link href="/welcome/register">새가족 등록하기</Link>
          </Button>
          <Button asChild variant="outline" className={cn(bigButton, 'bg-card')}>
            <Link href="/location">오시는 길 보기</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
