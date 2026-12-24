'use client'

import Link from 'next/link'
import { NEWS_CATEGORIES } from '@/lib/church'
import { Chip } from '@/lib/components/ui/chip'
import { Pager } from '@/lib/components/ui/pager'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { PageTitle, Photo, container } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function NewsList() {
  const church = useChurch((state) => ({
    arg: state.newsArg,
    news: state.news.suspend(state.newsArg),
    actions: state.actions,
  }))
  const { items, page, totalPages } = church.news.data
  return (
    <>
      <PageTitle title="소식" className="pb-6 sm:pb-8" />
      <div className={cn(container, 'pb-24')}>
        <div role="group" aria-label="종류로 고르기" className="flex flex-wrap gap-2">
          {['', ...NEWS_CATEGORIES].map((category) => (
            <Chip key={category} variant="outline" selected={church.arg.category === category} onClick={() => church.actions.findNews({ category })} className="h-12 px-5 text-body">
              {category || '전체'}
            </Chip>
          ))}
        </div>
        <ul className="mt-8 divide-y divide-border border-y border-border" aria-busy={church.news.isFetching}>
          {items.map((item) => (
            <li key={item.id}>
              <Link href={`/news/${item.id}`} className={cn('group flex items-center justify-between gap-5 py-6 sm:gap-10 sm:py-7', focusRing)}>
                <span className="min-w-0">
                  <span className="text-label font-semibold text-primary">{item.category}</span>
                  <span className="mt-1 block font-serif text-title-lg font-bold text-balance group-hover:text-primary sm:text-display-sm">{item.title}</span>
                  <span className="mt-1.5 block text-label text-muted-foreground">{item.dateLabel}</span>
                </span>
                {item.image ? <Photo image={item.image} alt="" sizes="200px" className="aspect-[4/3] w-24 shrink-0 rounded-lg sm:w-44" /> : null}
              </Link>
            </li>
          ))}
        </ul>
        {items.length ? null : <p className="py-16 text-title-lg font-normal text-soft-foreground">아직 올린 소식이 없어요.</p>}
        <Pager page={page} totalPages={totalPages} onChange={(next) => church.actions.findNews({ page: next })} className="mt-12" />
      </div>
    </>
  )
}
