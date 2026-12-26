'use client'

import { SearchIcon } from '@comwit/ui/icons'
import { SERMON_SERVICES } from '@/lib/church'
import { Chip } from '@/lib/components/ui/chip'
import { Input } from '@/lib/components/ui/input'
import { Pager } from '@/lib/components/ui/pager'
import { cn } from '@/lib/utils'
import { PageTitle, SermonTile, container } from '@/services/app/_components'
import { useChurch } from '@/services/app/state/church'

export default function Sermons() {
  const church = useChurch((state) => ({
    arg: state.sermonArg,
    sermons: state.sermons.suspend(state.sermonArg),
    actions: state.actions,
  }))
  const { items, page, totalPages } = church.sermons.data
  return (
    <>
      <PageTitle title="설교" className="pb-6 sm:pb-8" />
      <div className={cn(container, 'pb-24')}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="예배로 고르기" className="flex flex-wrap gap-2">
            {['', ...SERMON_SERVICES].map((service) => (
              <Chip
                key={service}
                variant="outline"
                selected={church.arg.service === service}
                onClick={() => church.actions.findSermons({ service })}
                className="h-12 px-5 text-body"
              >
                {service || '전체'}
              </Chip>
            ))}
          </div>
          <label className="relative block md:w-80">
            <span className="sr-only">설교 찾기</span>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={church.arg.search}
              onChange={(event) => church.actions.findSermons({ search: event.target.value })}
              placeholder="제목, 성경, 설교자로 찾기"
              className="h-14 bg-card pl-12 text-body"
            />
          </label>
        </div>

        {items.length ? (
          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" aria-busy={church.sermons.isFetching}>
            {items.map((sermon) => (
              <li key={sermon.id}>
                <SermonTile sermon={sermon} sizes="(max-width: 640px) 100vw, 370px" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-24 text-center text-title-lg font-normal text-soft-foreground">찾는 설교가 없어요. 다른 말로 찾아보세요.</p>
        )}
        <Pager page={page} totalPages={totalPages} onChange={(next) => church.actions.findSermons({ page: next })} className="mt-12" />
      </div>
    </>
  )
}
