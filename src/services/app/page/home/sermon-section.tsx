'use client'

import Link from 'next/link'
import { ChevronRightIcon } from '@comwit/ui/icons'
import type { Sermon } from '@/lib/church'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Photo, PlayMark, container, sectionTitle, textLink } from '@/services/app/_components'

export function SermonSection({ sermons }: { sermons: Sermon[] }) {
  const [latest, ...rest] = sermons
  if (!latest) return null
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className={container}>
        <div className="flex items-end justify-between gap-4">
          <h2 className={sectionTitle}>최근 설교</h2>
          <Link href="/sermons" className={textLink}>
            설교 모두 보기 <ChevronRightIcon className="size-5" />
          </Link>
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.65fr_1fr] lg:gap-14">
          <Link href={`/sermons/${latest.id}`} className={cn('group block rounded-card', focusRing)}>
            <span className="relative block overflow-hidden rounded-card">
              <Photo image={latest.image} alt="" sizes="(max-width: 1024px) 100vw, 720px" className="aspect-video w-full" />
              {latest.youtubeUrl ? <PlayMark className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 sm:size-16" /> : null}
            </span>
            <span className="mt-5 block font-serif text-[1.625rem] leading-snug font-bold text-balance group-hover:text-primary sm:text-[2rem]">
              {latest.title}
            </span>
            <span className="mt-2 block text-body text-soft-foreground">
              {latest.scripture} · {latest.preacher}
            </span>
          </Link>
          <ul className="divide-y divide-border border-y border-border lg:self-start">
            {rest.map((sermon) => (
              <li key={sermon.id}>
                <Link href={`/sermons/${sermon.id}`} className={cn('group flex gap-4 py-5', focusRing)}>
                  <Photo image={sermon.image} alt="" sizes="136px" className="aspect-[4/3] w-28 shrink-0 rounded-lg sm:w-32" />
                  <span className="min-w-0 self-center">
                    <span className="block font-serif text-title-lg font-bold text-balance group-hover:text-primary">{sermon.title}</span>
                    <span className="mt-1 block text-label text-muted-foreground">{sermon.scripture}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
