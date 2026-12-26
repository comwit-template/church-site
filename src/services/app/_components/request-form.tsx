'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { CheckIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Label } from '@/lib/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/lib/components/ui/radio-group'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { bigButton, container, sectionTitle } from './styles'

/** 큰 입력칸. 글자 18px, 높이 56px. */
export const bigInput = 'h-14 bg-card px-4 text-body'
export const bigTextarea = 'min-h-36 bg-card px-4 py-3.5 text-body'

/** 한 줄 전체를 눌러 고르는 선택지 */
export function Choices<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange(value: T): void }) {
  return (
    <fieldset>
      <legend className="text-label font-semibold">{label}</legend>
      <RadioGroup value={value} onValueChange={(next) => onChange(next as T)} className="mt-2 grid gap-2.5 sm:grid-cols-3">
        {options.map((option) => (
          <Label
            key={option}
            className={cn(
              'flex min-h-14 cursor-pointer items-center gap-3 rounded-control border border-input bg-card px-4 text-body font-medium',
              value === option && 'border-primary bg-primary-surface text-primary-ink',
            )}
          >
            <RadioGroupItem value={option} />
            {option}
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  )
}

export function Consent({ checked, onChange, title, children, error }: { checked: boolean; onChange(checked: boolean): void; title: string; children: React.ReactNode; error?: string }) {
  return (
    <div className="py-5">
      <Label className="flex min-h-8 cursor-pointer items-center gap-3 text-body font-semibold">
        <Checkbox checked={checked} onCheckedChange={onChange} aria-invalid={error ? true : undefined} className="size-7" />
        {title}
      </Label>
      <p className="mt-2 pl-10 text-label leading-relaxed text-soft-foreground">{children}</p>
      {error ? <p role="alert" className="mt-1.5 pl-10 text-label font-medium text-destructive">{error}</p> : null}
    </div>
  )
}

export function RequestNotice() {
  return sampleSite ? (
    <p className="mt-4 text-body text-pretty text-primary-ink">
      교회로 전송하지 않고 이 브라우저에만 저장합니다. 실제 개인정보는 입력하지 마세요.
    </p>
  ) : null
}

export function SendButton({ sending, error, children }: { sending: boolean; error: string | null; children: React.ReactNode }) {
  return (
    <div>
      {error ? <p role="alert" className="mb-4 text-body font-medium text-destructive">{error}</p> : null}
      <Button type="submit" disabled={sending} className={cn(bigButton, 'w-full sm:w-auto sm:min-w-56')}>
        {sampleSite ? '이 브라우저에만 저장' : sending ? '보내는 중…' : children}
      </Button>
    </div>
  )
}

/** 보낸 뒤 화면. 견본에서는 접수되지 않았다고 분명히 말한다. */
export function Sent({ title, description, onAgain }: { title: string; description: string; onAgain(): void }) {
  // 긴 양식의 맨 아래에서 보내므로 결과가 보이는 맨 위로 올린다.
  useEffect(() => scrollTo(0, 0), [])
  return (
    <section className={cn(container, 'flex flex-col items-center py-24 text-center sm:py-32')} role="status">
      <span className="grid size-20 place-items-center rounded-full bg-primary text-primary-foreground">
        <CheckIcon className="size-10" />
      </span>
      <h1 className={cn(sectionTitle, 'mt-8')}>{sampleSite ? '교회에 보내지 않았습니다' : title}</h1>
      <p className="mt-4 max-w-md text-title-lg font-normal text-pretty text-soft-foreground">
        {sampleSite ? '입력한 내용은 이 브라우저에만 저장합니다. 브라우저에서 저장을 차단한 경우에는 남지 않습니다.' : description}
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Button asChild className={bigButton}>
          <Link href="/" onClick={onAgain}>{sampleSite ? '지우고 홈으로' : '홈으로'}</Link>
        </Button>
        <Button type="button" variant="outline" className={cn(bigButton, 'bg-card')} onClick={onAgain}>
          {sampleSite ? '지우고 다시 쓰기' : '하나 더 보내기'}
        </Button>
      </div>
    </section>
  )
}
