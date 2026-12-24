'use client'

import Link from 'next/link'
import { ChevronRightIcon, PhoneIcon } from '@comwit/ui/icons'
import type { Church } from '@/lib/church'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { Photo, bigButton, container, sectionTitle, textLink } from '@/services/app/_components'

export function WaySection({ church }: { church: Church }) {
  const { location, contact } = church
  return (
    <section className={cn(container, 'grid items-center gap-9 pb-24 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pb-32')}>
      <Link href="/location" aria-label="오시는 길 자세히 보기" className="block overflow-hidden rounded-card border border-border">
        <Photo image={location.map} alt={`${church.name} 약도`} sizes="(max-width: 1024px) 100vw, 660px" className="aspect-[8/5] w-full" />
      </Link>
      <div>
        <h2 className={sectionTitle}>오시는 길</h2>
        <p className="mt-4 text-title-lg font-normal">{location.address}</p>
        {location.guides[0] ? <p className="mt-1 text-body text-soft-foreground">{location.guides[0].text}</p> : null}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild className={bigButton}>
            <a href={`tel:${contact.phone}`}>
              <PhoneIcon className="size-5" />
              {contact.phone}
            </a>
          </Button>
          <Link href="/location" className={textLink}>
            버스와 주차 <ChevronRightIcon className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
