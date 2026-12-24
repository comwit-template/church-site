'use client'

import Link from 'next/link'
import { ChevronRightIcon } from '@comwit/ui/icons'
import type { HomePhoto } from '@/lib/church'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Photo, container, sectionTitle, textLink } from '@/services/app/_components'

/** 가로로 넘겨 보는 사진. 계절과 모임이 섞여 교회의 한 해가 보인다. */
export function PhotosSection({ photos }: { photos: HomePhoto[] }) {
  if (!photos.length) return null
  return (
    <section className="pb-20 sm:pb-28">
      <div className={cn(container, 'flex items-end justify-between gap-4')}>
        <h2 className={sectionTitle}>함께한 날들</h2>
        <Link href="/gallery" className={textLink}>
          사진첩 <ChevronRightIcon className="size-5" />
        </Link>
      </div>
      <ul className="mt-8 grid snap-x snap-mandatory scroll-px-5 auto-cols-[78%] grid-flow-col gap-3 overflow-x-auto px-5 pb-3 sm:auto-cols-[42%] sm:gap-4 sm:px-8 lg:mx-auto lg:max-w-[1200px] lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible">
        {photos.map(({ image, albumId, albumTitle }) => (
          <li key={image.url} className="snap-start">
            <Link href={`/gallery/${albumId}`} className={cn('group block rounded-card', focusRing)}>
              <span className="block overflow-hidden rounded-card">
                <Photo image={image} alt="" sizes="(max-width: 640px) 78vw, 440px" className="aspect-[3/2] w-full transition-transform duration-slow group-hover:scale-[1.03]" />
              </span>
              <span className="mt-3 block text-body font-semibold">{albumTitle}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
