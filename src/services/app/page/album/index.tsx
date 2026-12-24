'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ChevronRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { keepPreviousKey } from '@/lib/state'
import { cn } from '@/lib/utils'
import { Missing, PageTitle, Photo, container, textLink } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'
import { Lightbox } from './lightbox'

export default function AlbumDetail() {
  const { id } = useParams<{ id?: string }>()
  const church = useChurch((state) => ({ album: state.album.suspend(id ?? keepPreviousKey) }))
  const [open, setOpen] = useState<number | null>(null)
  const album = church.album.data
  if (id == null && !album && !church.album.isSuccess) return null
  if (!album) return <Missing href="/gallery" label="사진첩으로" />
  // 장수가 홀수면 첫 장을 넓게 놓아 마지막 줄이 비지 않게 한다.
  const isWide = (index: number) => index === 0 && album.photos.length % 2 === 1
  return (
    <>
      <PageTitle title={album.title}>
        <p className="mt-3 text-title-lg font-normal text-soft-foreground">{album.dateLabel}</p>
      </PageTitle>
      <div className={cn(container, 'pb-24')}>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {album.photos.map((photo, index) => (
            <li key={photo.url} className={cn(isWide(index) && 'sm:col-span-2')}>
              <Button type="button" variant="plain" size="none" onClick={() => setOpen(index)} aria-label={`${index + 1}번째 사진 크게 보기`} className="block w-full overflow-hidden rounded-card">
                <Photo
                  image={photo}
                  alt={`${album.title} 사진 ${index + 1}`}
                  eager={index === 0}
                  sizes={isWide(index) ? '(max-width: 1200px) 100vw, 1140px' : '(max-width: 640px) 100vw, 560px'}
                  className={cn('aspect-[3/2] w-full', isWide(index) && 'sm:aspect-[2/1]')}
                />
              </Button>
            </li>
          ))}
        </ul>
        <Link href="/gallery" className={cn(textLink, 'mt-10')}>
          다른 사진 보기 <ChevronRightIcon className="size-5" />
        </Link>
      </div>
      <Lightbox title={album.title} photos={album.photos} index={open} onChange={setOpen} />
    </>
  )
}
