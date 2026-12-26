'use client'

import { useState } from 'react'
import { COMPANY, newcomerSchema, type NewcomerInput } from '@/lib/church'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'
import { fieldErrors } from '@/lib/form-errors'
import { cn } from '@/lib/utils'
import { Choices, Consent, PageTitle, RequestNotice, SendButton, Sent, bigInput, bigTextarea, container } from '@/services/app/_components'
import { useRequest } from '@/services/app/state/request'

const empty = { name: '', phone: '', company: COMPANY[0] as NewcomerInput['company'], message: '', privacyConsent: false, sensitiveConsent: false }

export default function Register() {
  const request = useRequest((state) => ({ sending: state.sending, error: state.error, sent: state.sent, actions: state.actions }))
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const set = (change: Partial<typeof empty>) => {
    setForm({ ...form, ...change })
    setErrors({})
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const found = fieldErrors(newcomerSchema, form)
    setErrors(found ?? {})
    if (!found) await request.actions.sendNewcomer(newcomerSchema.parse(form))
  }

  if (request.sent === 'newcomer')
    return (
      <Sent
        title="새가족 등록을 접수했습니다"
        description="담당자가 확인한 뒤 연락드리겠습니다."
        onAgain={() => {
          setForm(empty)
          request.actions.reset()
        }}
      />
    )
  return (
    <>
      <PageTitle title="새가족 등록" className="max-w-[760px]">
        <RequestNotice />
      </PageTitle>
      <form onSubmit={submit} noValidate className={cn(container, 'max-w-[760px] space-y-8 pb-24')}>
        <TextField label="이름" required error={errors.name}>
          <Input value={form.name} onChange={(event) => set({ name: event.target.value })} autoComplete="name" className={bigInput} />
        </TextField>
        <TextField label="전화번호" required error={errors.phone}>
          <Input type="tel" inputMode="tel" value={form.phone} onChange={(event) => set({ phone: event.target.value })} autoComplete="tel" placeholder="000-0000-0000" className={bigInput} />
        </TextField>
        <Choices label="누구와 오시나요?" options={COMPANY} value={form.company} onChange={(company) => set({ company })} />
        <TextField label="미리 알려 주실 것이 있나요?" helperText="아이 나이, 휠체어 자리처럼 도움이 필요한 일을 적어 주세요." error={errors.message}>
          <Textarea value={form.message} onChange={(event) => set({ message: event.target.value })} className={bigTextarea} />
        </TextField>
        <div className="divide-y divide-border border-y border-border">
          <Consent title="개인정보 수집·이용에 동의합니다 (필수)" checked={form.privacyConsent} onChange={(privacyConsent) => set({ privacyConsent })} error={errors.privacyConsent}>
            이름, 전화번호, 동행인 정보와 남긴 말씀은 새가족 안내 연락에만 사용하고 1년 뒤 삭제합니다. 동의하지 않으셔도 예배에 참석하실 수 있습니다.
          </Consent>
          <Consent title="민감정보 처리에 동의합니다 (필수)" checked={form.sensitiveConsent} onChange={(sensitiveConsent) => set({ sensitiveConsent })} error={errors.sensitiveConsent}>
            등록 내용에는 종교에 관한 정보가 포함됩니다. 새가족 담당자만 확인하며 외부에 공개하지 않습니다.
          </Consent>
        </div>
        <SendButton sending={request.sending} error={request.error}>등록하기</SendButton>
      </form>
    </>
  )
}
