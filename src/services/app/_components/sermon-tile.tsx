import Link from 'next/link'
import { PlayIcon } from '@comwit/ui/icons'
import type { Sermon } from '@/lib/church'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { Photo } from './photo'

export function PlayMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-14 place-items-center rounded-full bg-card/95 text-primary shadow-card transition-transform duration-base group-hover:scale-105',
        className,
      )}
    >
      <PlayIcon className="size-6 translate-x-0.5 fill-current" />
    </span>
  )
}

export function SermonTile({ sermon, sizes }: { sermon: Sermon; sizes: string }) {
  return (
    <Link href={`/sermons/${sermon.id}`} className={cn('group block rounded-card', focusRing)}>
      <span className="relative block overflow-hidden rounded-card">
        <Photo image={sermon.image} alt="" sizes={sizes} className="aspect-video w-full" />
        {sermon.youtubeUrl ? <PlayMark className="absolute bottom-3 left-3 size-12" /> : null}
      </span>
      <span className="mt-4 block font-serif text-title-lg font-bold text-balance group-hover:text-primary">{sermon.title}</span>
      <span className="mt-1 block text-label leading-relaxed text-soft-foreground">
        {sermon.scripture}
        <span className="mx-2 text-border-strong" aria-hidden="true">|</span>
        {sermon.preacher}
      </span>
      <span className="mt-0.5 block text-label text-muted-foreground">{sermon.dateLabel}</span>
    </Link>
  )
}
