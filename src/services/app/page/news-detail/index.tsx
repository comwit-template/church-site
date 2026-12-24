'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ChevronRightIcon } from '@comwit/ui/icons'
import { MarkdownViewer } from '@/lib/components/ui/markdown-viewer'
import { keepPreviousKey } from '@/lib/state'
import { cn } from '@/lib/utils'
import { Missing, Photo, container, textLink } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function NewsDetail() {
  const { id } = useParams<{ id?: string }>()
  const church = useChurch((state) => ({ item: state.newsItem.suspend(id ?? keepPreviousKey) }))
  const item = church.item.data
  if (id == null && !item && !church.item.isSuccess) return null
  if (!item) return <Missing href="/news" label="소식 목록으로" />
  return (
    <article className={cn(container, 'max-w-[860px] pt-10 pb-24 sm:pt-16')}>
      <p className="text-body font-semibold text-primary">{item.category}</p>
      <h1 className="mt-2 font-serif text-[2rem] leading-snug font-bold text-balance sm:text-[2.75rem]">{item.title}</h1>
      <p className="mt-3 text-body text-muted-foreground">{item.dateLabel}</p>
      {item.image ? <Photo image={item.image} alt="" eager sizes="(max-width: 860px) 100vw, 800px" className="mt-9 aspect-[3/2] w-full rounded-card" /> : null}
      <MarkdownViewer value={item.body} className="mt-9 text-title-lg leading-relaxed font-normal" />
      <Link href="/news" className={cn(textLink, 'mt-12')}>
        다른 소식 보기 <ChevronRightIcon className="size-5" />
      </Link>
    </article>
  )
}
