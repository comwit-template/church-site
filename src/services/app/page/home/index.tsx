'use client'

import { useChurch } from '@/services/app/state/church'
import { HeroSection } from './hero-section'
import { NewsSection } from './news-section'
import { PhotosSection } from './photos-section'
import { SermonSection } from './sermon-section'
import { TimesSection } from './times-section'
import { VisitSection } from './visit-section'
import { WaySection } from './way-section'

export default function Home() {
  const church = useChurch((state) => ({ info: state.info.suspend(), home: state.home.suspend() }))
  const info = church.info.data
  const home = church.home.data
  if (!info || !home) return null
  return (
    <>
      <HeroSection church={info} />
      <TimesSection services={info.services} notice={home.news[0]?.pinned ? home.news[0] : null} />
      <SermonSection sermons={home.sermons} />
      <VisitSection image={info.visit.image} />
      <NewsSection bulletin={home.bulletin} news={home.news} />
      <PhotosSection photos={home.photos} />
      <WaySection church={info} />
    </>
  )
}
