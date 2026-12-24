'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ClockIcon, FileTextIcon, MapPinIcon, PlayIcon } from '@comwit/ui/icons'
import { cn } from '@/lib/utils'

const items = [
  { href: '/worship', label: '예배', icon: ClockIcon },
  { href: '/sermons', label: '설교', icon: PlayIcon },
  { href: '/bulletins', label: '주보', icon: FileTextIcon },
  { href: '/location', label: '오시는 길', icon: MapPinIcon },
]
/** 글을 쓰는 화면에서는 키보드와 겹치지 않게 숨긴다. */
const FORMS = ['/welcome/register', '/prayer']

/** 매주 찾는 네 가지. 휴대폰에서만 보인다. */
export function QuickBar() {
  const pathname = usePathname()
  if (FORMS.includes(pathname)) return null
  return (
    <>
      <div aria-hidden="true" className="h-[calc(4.25rem+env(safe-area-inset-bottom))] bg-secondary md:hidden" />
      <nav aria-label="바로가기" className="fixed inset-x-0 bottom-0 z-sticky border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid grid-cols-4">
          {items.map(({ href, label, icon: Icon }) => {
            const current = pathname === href || pathname.startsWith(`${href}/`)
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current ? 'page' : undefined}
                  className={cn('flex h-[4.25rem] flex-col items-center justify-center gap-1 text-label font-semibold', current ? 'text-primary' : 'text-soft-foreground')}
                >
                  <Icon className="size-6" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
