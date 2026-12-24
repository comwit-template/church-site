'use client'

import Link from 'next/link'
import { CopyIcon, ExternalLinkIcon, PhoneIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { toast } from '@/lib/components/ui/toast'
import { cn } from '@/lib/utils'
import { PageTitle, Photo, bigButton, container } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function Location() {
  const church = useChurch((state) => ({ info: state.info.suspend() }))
  const info = church.info.data
  if (!info) return null
  const { location, contact } = info

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(location.address)
      toast.success('주소를 복사했어요')
    } catch {
      toast.error('복사하지 못했어요. 주소를 길게 눌러 복사해 주세요.')
    }
  }

  return (
    <>
      <PageTitle title="오시는 길">
        <p className="mt-3 text-title-lg font-normal sm:text-display-sm sm:font-normal">{location.address}</p>
      </PageTitle>
      <div className={cn(container, 'pb-24')}>
        <Photo image={location.map} alt={`${info.name} 약도`} eager sizes="(max-width: 1200px) 100vw, 1140px" className="aspect-[8/5] w-full rounded-card border border-border" />
        <div className="mt-6 flex flex-wrap gap-3">
          {location.mapUrl ? (
            <Button asChild className={bigButton}>
              <Link href={location.mapUrl} prefetch={false} target="_blank" rel="noreferrer">
                <ExternalLinkIcon className="size-5" />
                지도 앱에서 열기
              </Link>
            </Button>
          ) : null}
          <Button asChild variant={location.mapUrl ? 'outline' : 'default'} className={bigButton}>
            <a href={`tel:${contact.phone}`}>
              <PhoneIcon className="size-5" />
              전화로 길 묻기
            </a>
          </Button>
          <Button type="button" variant="outline" className={cn(bigButton, 'bg-card')} onClick={copyAddress}>
            <CopyIcon className="size-5" />
            주소 복사
          </Button>
        </div>
        <dl className="mt-14 grid gap-x-16 border-t-2 border-foreground sm:grid-cols-2">
          {location.guides.map((guide) => (
            <div key={guide.title} className="border-b border-border py-6">
              <dt className="font-serif text-title-lg font-bold">{guide.title}</dt>
              <dd className="mt-1.5 text-body text-pretty text-soft-foreground">{guide.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}
