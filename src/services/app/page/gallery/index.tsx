'use client'

import Link from 'next/link'
import { Pager } from '@/lib/components/ui/pager'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { PageTitle, Photo, container } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function Gallery() {
  const church = useChurch((state) => ({
    albums: state.albums.suspend({ page: state.albumPage }),
    actions: state.actions,
  }))
  const { items, page, totalPages } = church.albums.data
  return (
    <>
      <PageTitle title="사진첩" />
      <div className={cn(container, 'pb-24')}>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {items.map((album, index) => (
            <li key={album.id} className="sm:first:col-span-2">
              <Link href={`/gallery/${album.id}`} className={cn('group block rounded-card', focusRing)}>
                <span className="block overflow-hidden rounded-card">
                  <Photo
                    image={album.photos[0]}
                    alt=""
                    eager={index === 0}
                    sizes={index === 0 ? '(max-width: 1200px) 100vw, 1140px' : '(max-width: 640px) 100vw, 560px'}
                    className={cn('aspect-[3/2] w-full transition-transform duration-slow group-hover:scale-[1.02]', index === 0 && 'sm:aspect-[2/1]')}
                  />
                </span>
                <span className="mt-4 block font-serif text-display-sm">{album.title}</span>
                <span className="mt-1 block text-body text-muted-foreground">{album.dateLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
        {items.length ? null : <p className="py-16 text-title-lg font-normal text-soft-foreground">아직 올린 사진이 없어요.</p>}
        <Pager page={page} totalPages={totalPages} onChange={church.actions.setAlbumPage} className="mt-12" />
      </div>
    </>
  )
}
