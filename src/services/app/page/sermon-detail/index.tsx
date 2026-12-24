'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ChevronRightIcon } from '@comwit/ui/icons'
import { keepPreviousKey } from '@/lib/state'
import { cn } from '@/lib/utils'
import { Missing, container, textLink } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'
import { SermonPlayer } from './player'

export default function SermonDetail() {
  const { id } = useParams<{ id?: string }>()
  const church = useChurch((state) => ({ sermon: state.sermon.suspend(id ?? keepPreviousKey) }))
  const sermon = church.sermon.data
  if (id == null && !sermon && !church.sermon.isSuccess) return null
  if (!sermon) return <Missing href="/sermons" label="설교 목록으로" />
  return (
    <article className={cn(container, 'max-w-[1000px] pt-6 pb-24 sm:pt-12')}>
      <SermonPlayer key={sermon.id} sermon={sermon} />
      <h1 className="mt-8 font-serif text-[2rem] leading-snug font-bold text-balance sm:mt-10 sm:text-[2.75rem]">{sermon.title}</h1>
      <p className="mt-4 text-title-lg text-primary">{sermon.scripture}</p>
      <p className="mt-1 text-body text-soft-foreground">
        {sermon.preacher} · {sermon.service} · {sermon.dateLabel}
      </p>
      {sermon.summary ? <p className="mt-8 max-w-[38rem] text-title-lg leading-relaxed font-normal text-pretty whitespace-pre-line">{sermon.summary}</p> : null}
      <Link href="/sermons" className={cn(textLink, 'mt-10')}>
        다른 설교 보기 <ChevronRightIcon className="size-5" />
      </Link>
    </article>
  )
}
