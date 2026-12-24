'use client'

import { useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MenuIcon, PhoneIcon, XIcon } from '@comwit/ui/icons'
import type { Church } from '@/lib/church'
import { BrandMark } from '@/lib/components/brand-mark'
import { Button } from '@/lib/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/lib/components/ui/sheet'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { menu } from './menu'
import { TextSizeButton } from './text-size-button'

const onScroll = (update: () => void) => {
  addEventListener('scroll', update, { passive: true })
  return () => removeEventListener('scroll', update)
}

export function Header({ church }: { church: Church }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const scrolled = useSyncExternalStore(onScroll, () => scrollY > 24, () => false)
  const onPhoto = pathname === '/' && !scrolled
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className={cn(
        'sticky top-0 z-sticky transition-colors duration-base',
        onPhoto ? 'bg-transparent' : 'border-b border-border bg-background/95 backdrop-blur',
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1200px] items-center gap-2 px-5 sm:h-20 sm:px-8">
        <Link href="/" className={cn('mr-auto flex min-h-12 items-center gap-2.5 rounded-lg text-primary', focusRing)}>
          <BrandMark size={40} />
          <span className="font-serif text-[1.375rem] leading-none font-bold whitespace-nowrap text-foreground">{church.name}</span>
        </Link>

        <nav aria-label="주요 메뉴" className="hidden xl:block">
          <ul className="flex items-center">
            {menu.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? 'page' : undefined}
                  className={cn(
                    'flex h-12 items-center rounded-lg px-2.5 text-label font-semibold whitespace-nowrap hover:text-primary',
                    focusRing,
                    isCurrent(item.href) && 'text-primary underline decoration-2 underline-offset-8',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <TextSizeButton className="ml-2 hidden sm:inline-flex" />
        <Button type="button" variant="outline" className="h-12 bg-card/80 px-4 xl:hidden" onClick={() => setOpen(true)}>
          <MenuIcon className="size-5" />
          메뉴
        </Button>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" glassVariant="frosted" showCloseButton={false} className="flex w-full flex-col gap-0 overflow-y-auto bg-background p-0 sm:max-w-md">
          <SheetHeader className="flex-row items-center justify-between px-6 pt-3 pb-1">
            <SheetTitle className="text-title-lg">메뉴</SheetTitle>
            <SheetDescription className="sr-only">{church.name} 화면 목록</SheetDescription>
            <SheetClose asChild>
              <Button type="button" variant="outline" className="h-12 bg-card px-4">
                <XIcon className="size-5" />
                닫기
              </Button>
            </SheetClose>
          </SheetHeader>
          <nav aria-label="전체 메뉴" className="px-6">
            <ul className="divide-y divide-border">
              {[...menu, { href: '/prayer', label: '기도 요청' }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                    className={cn('flex min-h-[3.75rem] items-center font-serif text-[1.375rem] font-bold', isCurrent(item.href) && 'text-primary')}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid grid-cols-2 gap-3 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <Button asChild className="h-14 text-body">
              <a href={`tel:${church.contact.phone}`}>
                <PhoneIcon className="size-5" />
                전화하기
              </a>
            </Button>
            <TextSizeButton className="h-14 px-3 text-body" />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
