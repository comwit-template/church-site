import type { Bulletin } from '@/lib/church'
import { cn } from '@/lib/utils'
import { Photo } from './photo'

/** 주보를 종이처럼 보여 준다. 사진 없이 PDF 만 올린 주보는 제목이 적힌 종이로 보인다. */
export function BulletinPaper({ bulletin, page = 0, sizes, className }: { bulletin: Bulletin; page?: number; sizes: string; className?: string }) {
  const image = bulletin.pages[page]
  const paper = cn('aspect-[1131/1600] w-full rounded-sm bg-card shadow-lg', className)
  if (image) return <Photo image={image} alt={`${bulletin.title} ${page + 1}쪽`} sizes={sizes} className={paper} />
  return (
    <div className={cn(paper, 'flex flex-col justify-center p-6 text-center')}>
      <p className="font-serif text-display-sm">{bulletin.title}</p>
      <p className="mt-3 text-label text-muted-foreground">{bulletin.dateLabel}</p>
    </div>
  )
}
