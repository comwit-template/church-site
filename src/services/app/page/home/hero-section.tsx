'use client'

import Link from 'next/link'
import { firstVisit, type Church } from '@/lib/church'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { Hill, bigButton, container } from '@/services/app/_components'

export function HeroSection({ church }: { church: Church }) {
  const visit = firstVisit(church.services)
  const { title, image, mobileImage } = church.welcome
  return (
    // 헤더 높이만큼 끌어올려 하늘이 화면 맨 위부터 이어지게 한다.
    <section className="relative -mt-[4.5rem] min-h-[33rem] overflow-hidden sm:-mt-20 md:min-h-[clamp(34rem,72svh,52rem)]">
      <picture>
        <source media="(max-width: 767px)" srcSet={mobileImage.url} />
        <img
          src={image.url}
          alt={`${church.name}로 올라가는 사람들`}
          width={image.width}
          height={image.height}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-[50%_0%] md:object-[38%_4%]"
        />
      </picture>
      {/* 어떤 사진을 넣어도 문구가 읽히도록 하늘 쪽만 바탕색으로 밝힌다. */}
      <div className="absolute inset-x-0 top-0 h-3/5 bg-linear-to-b from-background via-background/60 to-transparent md:from-background/90 md:via-background/30" />
      <div className={cn(container, 'relative pt-[5.75rem] pb-24 sm:pt-28')}>
        <h1 className="font-serif text-[2.125rem] leading-[1.32] font-bold whitespace-pre-line text-foreground sm:text-[3rem] lg:text-[3.75rem] lg:leading-[1.25]">
          {title}
        </h1>
        {visit ? (
          <Link href="/welcome" className="mt-3 block max-w-fit text-label font-semibold hover:underline sm:text-body md:max-w-[48%]">
            <span className="inline-block">{visit.worship}</span>{' '}
            <span className="inline-block"><span className="hidden min-[360px]:inline">· </span>{visit.arrival} 도착</span>
          </Link>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-5">
          <Button asChild className={cn(bigButton, 'px-6 sm:px-7')}>
            <Link href="/welcome">첫 방문 안내</Link>
          </Button>
          {/* 휴대폰에서는 아래 바로가기 줄에 있다. */}
          <Button asChild variant="outline" className={cn(bigButton, 'hidden bg-card/90 px-7 md:inline-flex')}>
            <Link href="/location">오시는 길</Link>
          </Button>
        </div>
      </div>
      <Hill className="absolute inset-x-0 -bottom-px text-background" />
    </section>
  )
}
