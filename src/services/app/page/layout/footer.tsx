import Link from 'next/link'
import type { Church } from '@/lib/church'
import { BrandMark } from '@/lib/components/brand-mark'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, textLink } from '@/services/app/_components'

export function Footer({ church }: { church: Church }) {
  const { contact, location } = church
  return (
    <footer className="mt-auto border-t border-border bg-secondary">
      <div className={cn(container, 'grid gap-10 py-12 md:grid-cols-[1.4fr_1fr] md:py-16')}>
        <div>
          <p className="flex items-center gap-2.5">
            <BrandMark size={36} className="text-primary" />
            <span className="font-serif text-title-lg font-bold">{church.name}</span>
          </p>
          <address className="mt-5 space-y-1 text-body text-soft-foreground not-italic">
            <p>{location.address}</p>
            <p>
              <a href={`tel:${contact.phone}`} className="font-semibold text-foreground underline-offset-4 hover:underline">
                {contact.phone}
              </a>
              {contact.hours ? <span className="block sm:ml-3 sm:inline">{contact.hours}</span> : null}
            </p>
            {contact.email ? <p>{contact.email}</p> : null}
            {contact.registration ? <p>고유번호 {contact.registration}</p> : null}
          </address>
        </div>
        <nav aria-label="바로 가기" className="flex flex-wrap content-start gap-x-8 md:justify-end">
          <Link href="/welcome/register" className={textLink}>새가족 등록</Link>
          <Link href="/prayer" className={textLink}>기도 요청</Link>
          <Link href="/worship#offering" className={textLink}>헌금 안내</Link>
        </nav>
        {sampleSite ? (
          <p className="text-label text-muted-foreground md:col-span-2">
            견본 사이트예요. 이름과 연락처, 행사는 가상이고 사진은 AI로 만들었어요.
          </p>
        ) : null}
      </div>
    </footer>
  )
}
