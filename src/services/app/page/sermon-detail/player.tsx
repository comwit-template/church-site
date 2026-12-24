'use client'

import { useState } from 'react'
import { youtubeId, type Sermon } from '@/lib/church'
import { Button } from '@/lib/components/ui/button'
import { Photo, PlayMark } from '@/services/app/_components'

/** 누르기 전에는 유튜브에 아무것도 요청하지 않는다. 주소가 없으면 자리만 보여 준다. */
export function SermonPlayer({ sermon }: { sermon: Sermon }) {
  const [playing, setPlaying] = useState(false)
  const video = youtubeId(sermon.youtubeUrl)

  if (video && playing)
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0`}
        title={sermon.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="aspect-video w-full rounded-card bg-foreground"
      />
    )

  const cover = <Photo image={sermon.image} alt="" eager sizes="(max-width: 1000px) 100vw, 940px" className="aspect-video w-full" />
  if (video)
    return (
      <Button type="button" variant="plain" size="none" onClick={() => setPlaying(true)} aria-label={`${sermon.title} 재생`} className="group relative block w-full overflow-hidden rounded-card">
        {cover}
        <PlayMark className="absolute inset-0 m-auto size-20" />
      </Button>
    )
  return (
    <div className="overflow-hidden rounded-card">
      {cover}
      <p className="bg-primary-surface px-5 py-4 text-body font-medium text-primary-ink sm:px-7">내 유튜브 주소를 넣으면 여기서 재생돼요.</p>
    </div>
  )
}
