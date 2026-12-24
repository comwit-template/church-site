'use client'

import Link from 'next/link'
import { ChevronRightIcon } from '@comwit/ui/icons'
import type { Bulletin, News } from '@/lib/church'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { BulletinPaper, container, sectionTitle, textLink } from '@/services/app/_components'

export function NewsSection({ bulletin, news }: { bulletin: Bulletin | null; news: News[] }) {
  return (
    <section className={cn(container, 'grid gap-16 py-20 sm:py-28 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-24')}>
      {bulletin ? (
        <div>
          <h2 className={sectionTitle}>이번 주 주보</h2>
          <Link href={`/bulletins/${bulletin.id}`} className={cn('mt-8 block max-w-[20rem] rounded-sm', focusRing)}>
            <BulletinPaper bulletin={bulletin} sizes="320px" />
            <span className="mt-5 block text-body font-semibold">{bulletin.dateLabel}</span>
          </Link>
        </div>
      ) : null}
      <div>
        <div className="flex items-end justify-between gap-4">
          <h2 className={sectionTitle}>교회 소식</h2>
          <Link href="/news" className={textLink}>
            더 보기 <ChevronRightIcon className="size-5" />
          </Link>
        </div>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {news.map((item) => (
            <li key={item.id}>
              <Link href={`/news/${item.id}`} className={cn('group block py-6', focusRing)}>
                <span className="text-label font-semibold text-primary">{item.category}</span>
                <span className="mt-1 block font-serif text-title-lg font-bold text-balance group-hover:text-primary sm:text-display-sm">
                  {item.title}
                </span>
                <span className="mt-1.5 block text-label text-muted-foreground">{item.dateLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
