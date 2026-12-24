'use client'

import Link from 'next/link'
import { DownloadIcon } from '@comwit/ui/icons'
import type { Bulletin } from '@/lib/church'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { BulletinPaper, bigButton } from '@/services/app/_components'

/** 주보 한 부. 넓은 화면에서는 펼친 종이처럼 나란히 놓는다. */
export function BulletinView({ bulletin }: { bulletin: Bulletin }) {
  const pages = Math.max(1, bulletin.pages.length)
  return (
    <div>
      <div className={cn('grid gap-5 sm:gap-6', pages > 1 ? 'md:grid-cols-2' : 'max-w-xl')}>
        {Array.from({ length: pages }, (_, page) => (
          <BulletinPaper key={page} bulletin={bulletin} page={page} sizes="(max-width: 768px) 100vw, 560px" />
        ))}
      </div>
      {bulletin.file ? (
        <Button asChild className={cn(bigButton, 'mt-8')}>
          <Link href={bulletin.file.url} prefetch={false} target="_blank" rel="noreferrer">
            <DownloadIcon className="size-5" />
            PDF로 크게 보기
          </Link>
        </Button>
      ) : null}
    </div>
  )
}
