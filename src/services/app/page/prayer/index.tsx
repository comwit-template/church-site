'use client'

import { useState } from 'react'
import { PRAYER_SCOPES, prayerSchema, type PrayerInput } from '@/lib/church'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'
import { fieldErrors } from '@/lib/form-errors'
import { cn } from '@/lib/utils'
import { Choices, Consent, PageTitle, SendButton, Sent, bigInput, bigTextarea, container } from '@/services/app/_components'
import { useRequest } from '@/services/app/state/request'

const empty = { name: '', content: '', scope: PRAYER_SCOPES[0] as PrayerInput['scope'], privacyConsent: false, sensitiveConsent: false }

export default function Prayer() {
  const request = useRequest((state) => ({ sending: state.sending, error: state.error, sent: state.sent, actions: state.actions }))
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const set = (change: Partial<typeof empty>) => {
    setForm({ ...form, ...change })
    setErrors({})
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const found = fieldErrors(prayerSchema, form)
    setErrors(found ?? {})
    if (!found) await request.actions.sendPrayer(prayerSchema.parse(form))
  }

  if (request.sent === 'prayer')
    return (
      <Sent
        title="함께 기도할게요"
        onAgain={() => {
          setForm(empty)
          request.actions.reset()
        }}
      />
    )
  return (
    <>
      <PageTitle title="기도 요청" className="max-w-[760px]" />
      <form onSubmit={submit} noValidate className={cn(container, 'max-w-[760px] space-y-8 pb-24')}>
        <TextField label="기도 제목" required error={errors.content}>
          <Textarea value={form.content} onChange={(event) => set({ content: event.target.value })} className={cn(bigTextarea, 'min-h-48')} />
        </TextField>
        <TextField label="이름" helperText="적지 않으셔도 돼요." error={errors.name}>
          <Input value={form.name} onChange={(event) => set({ name: event.target.value })} autoComplete="name" className={bigInput} />
        </TextField>
        <Choices label="누구와 나눌까요?" options={PRAYER_SCOPES} value={form.scope} onChange={(scope) => set({ scope })} />
        <div className="divide-y divide-border border-y border-border">
          <Consent title="개인정보 수집·이용에 동의해요 (필수)" checked={form.privacyConsent} onChange={(privacyConsent) => set({ privacyConsent })} error={errors.privacyConsent}>
            이름과 기도 제목을 기도하는 데에만 쓰고 1년 뒤 지워요. 동의하지 않으시면 교회로 전화해 주세요.
          </Consent>
          <Consent title="민감정보 처리에 동의해요 (필수)" checked={form.sensitiveConsent} onChange={(sensitiveConsent) => set({ sensitiveConsent })} error={errors.sensitiveConsent}>
            종교나 건강처럼 민감한 내용이 담길 수 있어요. 고르신 분들만 보고 다른 곳에 알리지 않아요.
          </Consent>
        </div>
        <SendButton sending={request.sending} error={request.error}>기도 요청 보내기</SendButton>
      </form>
    </>
  )
}
