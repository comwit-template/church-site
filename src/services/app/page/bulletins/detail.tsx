'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ChevronRightIcon } from '@comwit/ui/icons'
import { keepPreviousKey } from '@/lib/state'
import { cn } from '@/lib/utils'
import { Missing, PageTitle, container, textLink } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'
import { BulletinView } from './view'

export function BulletinDetail() {
  const { id } = useParams<{ id?: string }>()
  const church = useChurch((state) => ({ bulletin: state.bulletin.suspend(id ?? keepPreviousKey) }))
  const bulletin = church.bulletin.data
  if (id == null && !bulletin && !church.bulletin.isSuccess) return null
  if (!bulletin) return <Missing href="/bulletins" label="주보 목록으로" />
  return (
    <>
      <PageTitle title={bulletin.title}>
        <p className="mt-3 text-title-lg font-normal text-soft-foreground">{bulletin.dateLabel}</p>
      </PageTitle>
      <div className={cn(container, 'pb-24')}>
        <BulletinView bulletin={bulletin} />
        <Link href="/bulletins" className={cn(textLink, 'mt-8')}>
          다른 주보 보기 <ChevronRightIcon className="size-5" />
        </Link>
      </div>
    </>
  )
}
