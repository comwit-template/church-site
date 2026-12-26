'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { Hill, Photo, bigButton, container } from '@/services/app/_components'

/** 이 화면에서 색을 꽉 채우는 단 한 곳. 처음 오는 사람에게 말을 건다. */
export function VisitSection({ image }: { image: ImageAsset }) {
  return (
    <section className="bg-secondary">
      <Hill className="-mb-px text-primary" />
      <div className="bg-primary text-primary-foreground">
        <div className={cn(container, 'grid items-center gap-9 pt-4 pb-20 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:pt-6 lg:pb-28')}>
          <div>
            <h2 className="font-serif text-[2rem] leading-snug font-bold text-balance sm:text-[2.75rem]">
              처음 오시면
              <br />
              문 앞에서 맞아 드려요
            </h2>
            <p className="mt-5 text-title-lg font-normal text-pretty">새가족 등록 없이도 예배에 참석하실 수 있습니다.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="secondary" className={cn(bigButton, 'bg-card text-primary hover:bg-secondary')}>
                <Link href="/welcome">첫 방문 안내</Link>
              </Button>
              <Button asChild variant="outline" className={cn(bigButton, 'border-primary-foreground/50 bg-transparent hover:bg-primary-strong hover:text-primary-foreground')}>
                <Link href="/welcome/register">새가족 등록</Link>
              </Button>
            </div>
          </div>
          <Photo image={image} alt="교회 문 앞에서 반갑게 맞는 사람들" sizes="(max-width: 1024px) 100vw, 660px" className="aspect-[3/2] w-full rounded-card" />
        </div>
      </div>
    </section>
  )
}
