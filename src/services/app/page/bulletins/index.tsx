'use client'

import Link from 'next/link'
import { Pager } from '@/lib/components/ui/pager'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { BulletinPaper, PageTitle, container, sectionTitle } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'
import { BulletinView } from './view'

export default function Bulletins() {
  const church = useChurch((state) => ({
    bulletins: state.bulletins.suspend({ page: state.bulletinPage }),
    actions: state.actions,
  }))
  const { items, page, totalPages } = church.bulletins.data
  const latest = page === 1 ? items[0] : undefined
  const past = latest ? items.filter((item) => item !== latest) : items
  return (
    <>
      <PageTitle title="주보">
        {latest ? <p className="mt-3 text-title-lg font-normal text-soft-foreground">{latest.dateLabel}</p> : null}
      </PageTitle>
      <div className={cn(container, 'pb-24')}>
        {latest ? <BulletinView bulletin={latest} /> : null}
        {past.length ? (
          <section className={latest ? 'mt-20' : undefined}>
            <h2 className={sectionTitle}>지난 주보</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
              {past.map((bulletin) => (
                <li key={bulletin.id}>
                  <Link href={`/bulletins/${bulletin.id}`} className={cn('block rounded-sm', focusRing)}>
                    <BulletinPaper bulletin={bulletin} sizes="(max-width: 640px) 50vw, 270px" />
                    <span className="mt-4 block text-label font-semibold sm:text-body">{bulletin.dateLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {items.length ? null : <p className="py-16 text-title-lg font-normal text-soft-foreground">아직 올린 주보가 없어요.</p>}
        <Pager page={page} totalPages={totalPages} onChange={church.actions.setBulletinPage} className="mt-12" />
      </div>
    </>
  )
}
