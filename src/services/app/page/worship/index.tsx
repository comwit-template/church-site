'use client'

import Link from 'next/link'
import { CopyIcon, PlayIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { toast } from '@/lib/components/ui/toast'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { LeaderRow, PageTitle, Photo, ServiceTimes, bigButton, container, sectionTitle } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function Worship() {
  const church = useChurch((state) => ({ info: state.info.suspend() }))
  const info = church.info.data
  if (!info) return null
  const { offering, worship } = info

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(`${offering.bank} ${offering.account}`)
      toast.success('계좌번호를 복사했어요')
    } catch {
      toast.error('복사하지 못했어요. 번호를 길게 눌러 복사해 주세요.')
    }
  }

  return (
    <>
      <PageTitle title="예배 안내" />
      <div className={container}>
        <ServiceTimes services={info.services} />
        {worship.liveUrl ? (
          <Button asChild className={cn(bigButton, 'mt-8')}>
            <Link href={worship.liveUrl} prefetch={false} target="_blank">
              <PlayIcon className="size-5" />
              실시간 예배 보기
            </Link>
          </Button>
        ) : sampleSite ? (
          <p className="mt-8 rounded-control bg-primary-surface px-5 py-4 text-body text-primary-ink">
            유튜브 채널 주소를 넣으면 여기에 ‘실시간 예배 보기’ 버튼이 생겨요.
          </p>
        ) : null}
      </div>
      <div className={cn(container, 'pt-16 sm:pt-24')}>
        <Photo image={worship.image} alt="함께 찬송을 부르는 예배 모습" sizes="(max-width: 1200px) 100vw, 1140px" className="aspect-[3/2] w-full rounded-card sm:aspect-[2/1]" />
      </div>
      <section className={cn(container, 'grid gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-24')}>
        <div>
          <h2 className={sectionTitle}>주일 예배 순서</h2>
          <ul className="mt-6">
            {worship.order.map((step) => (
              <LeaderRow key={step.name} name={step.name} value={step.note} />
            ))}
          </ul>
        </div>
        <div id="offering" className="scroll-mt-28">
          <h2 className={sectionTitle}>헌금 안내</h2>
          <p className="mt-6 text-title-lg font-normal text-soft-foreground">{offering.bank}</p>
          <p className="mt-1 font-serif text-[1.75rem] font-bold tabular-nums sm:text-[2.125rem]">{offering.account}</p>
          <p className="mt-1 text-body text-soft-foreground">예금주 {offering.holder}</p>
          <Button type="button" variant="outline" className={cn(bigButton, 'mt-6 bg-card')} onClick={copyAccount}>
            <CopyIcon className="size-5" />
            계좌번호 복사
          </Button>
          {offering.note ? <p className="mt-5 text-body leading-relaxed text-pretty whitespace-pre-line text-soft-foreground">{offering.note}</p> : null}
          {sampleSite ? <p className="mt-2 text-label text-muted-foreground">견본 계좌예요. 실제로 보내지 마세요.</p> : null}
        </div>
      </section>
    </>
  )
}
