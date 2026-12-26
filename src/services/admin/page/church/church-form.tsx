'use client'

import { useState } from 'react'
import { DAYS, SERVICE_GROUPS, churchSchema, type Church, type ServiceTime } from '@/lib/church'
import { Button } from '@/lib/components/ui/button'
import { Chip } from '@/lib/components/ui/chip'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'
import { TimePicker } from '@/lib/components/ui/time-picker'
import { AdminSection, ImageField, PickChips } from '@/services/admin/_components'
import { RowsEditor } from './rows-editor'

function TextInput({ label, value, onChange, multiline, placeholder, helperText }: { label: string; value: string; onChange(value: string): void; multiline?: boolean; placeholder?: string; helperText?: string }) {
  return (
    <TextField label={label} helperText={helperText}>
      {multiline ? (
        <Textarea value={value} onChange={(event) => onChange(event.target.value)} className="min-h-20 bg-card" />
      ) : (
        <Input value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="h-11 bg-card" />
      )}
    </TextField>
  )
}

/** 어느 칸이 잘못됐는지 사람이 읽는 자리 이름으로 알려 준다. */
const PLACES: Record<string, string> = {
  name: '교회 이름', welcome: '첫 화면', services: '예배 시간', worship: '예배 순서', visit: '첫 방문 안내', pastor: '담임목사',
  departments: '다음세대', location: '오시는 길', offering: '헌금', contact: '연락처',
}

export function ChurchForm({ initial, saving, onSave }: { initial: Church; saving: boolean; onSave(church: Church): Promise<void> }) {
  const [church, setChurch] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  const set = <K extends keyof Church>(key: K, change: Church[K] extends unknown[] | string ? Church[K] : Partial<Church[K]>) => {
    setError(null)
    setChurch((now) => {
      const old = now[key]
      return { ...now, [key]: Array.isArray(change) || typeof change === 'string' ? change : { ...(old as object), ...(change as object) } }
    })
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const parsed = churchSchema.safeParse(church)
    if (!parsed.success) {
      const [issue] = parsed.error.issues
      return setError(`${PLACES[String(issue.path[0])] ?? ''}: ${issue.message}`)
    }
    setError(null)
    await onSave(parsed.data)
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <AdminSection title="첫 화면">
        <TextInput label="교회 이름" value={church.name} onChange={(name) => set('name', name)} />
        <TextInput label="환영 문구" multiline value={church.welcome.title} onChange={(title) => set('welcome', { title })} helperText="두 줄까지가 보기 좋아요." />
        <div className="flex flex-wrap gap-8">
          <ImageField label="큰 화면 사진 (가로)" image={church.welcome.image} onChange={(image) => image && set('welcome', { image })} />
          <ImageField label="휴대폰 사진 (세로)" image={church.welcome.mobileImage} onChange={(mobileImage) => mobileImage && set('welcome', { mobileImage })} />
        </div>
      </AdminSection>

      <AdminSection title="예배 시간">
        <RowsEditor<ServiceTime> rows={church.services} noun="예배" blank={() => ({ name: '', group: '주일', days: [0], time: '11:00', place: '본당' })} onChange={(services) => set('services', services)}>
          {(service, change) => (
            <>
              <TextInput label="예배 이름" value={service.name} onChange={(name) => change({ name })} />
              <TextInput label="장소" value={service.place} onChange={(place) => change({ place })} />
              <TextField label="시간">
                <TimePicker value={service.time} onChange={(time) => change({ time })} className="h-11 bg-card" />
              </TextField>
              <PickChips label="묶음" options={SERVICE_GROUPS} value={service.group} onChange={(group) => change({ group, days: group === '주일' ? [0] : service.days })} />
              <Chip
                variant="outline"
                selected={Boolean(service.visitArrival)}
                className="h-11 self-end"
                onClick={() => set('services', church.services.map((row) => ({
                  ...row,
                  visitArrival: row === service && !row.visitArrival ? row.time : undefined,
                })))}
              >
                첫 방문 추천 예배
              </Chip>
              {service.visitArrival ? (
                <TextField label="권장 도착 시간">
                  <TimePicker stepMinutes={5} value={service.visitArrival} onChange={(visitArrival) => change({ visitArrival })} className="h-11 bg-card" />
                </TextField>
              ) : null}
              {service.group === '주중' ? (
                <div role="group" aria-label="요일" className="flex flex-wrap gap-1.5 sm:col-span-2">
                  {DAYS.map((day, index) => {
                    const on = service.days.includes(index)
                    return (
                      <Chip key={day} variant="outline" selected={on} className="size-10 p-0" onClick={() => change({ days: on ? service.days.filter((other) => other !== index) : [...service.days, index].sort() })}>
                        {day}
                      </Chip>
                    )
                  })}
                </div>
              ) : null}
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="예배 순서">
        <ImageField label="예배 사진" image={church.worship.image} onChange={(image) => image && set('worship', { image })} />
        <TextInput label="실시간 예배 주소" value={church.worship.liveUrl} placeholder="https://" helperText="유튜브 채널이나 실시간 영상 주소를 넣으면 예배 안내에 버튼이 생겨요." onChange={(liveUrl) => set('worship', { liveUrl })} />
        <RowsEditor rows={church.worship.order} noun="순서" blank={() => ({ name: '', note: '' })} onChange={(order) => set('worship', { order })}>
          {(step, change) => (
            <>
              <TextInput label="순서" value={step.name} onChange={(name) => change({ name })} />
              <TextInput label="맡은 사람" value={step.note} onChange={(note) => change({ note })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="첫 방문 안내">
        <ImageField label="사진" image={church.visit.image} onChange={(image) => image && set('visit', { image })} />
        <RowsEditor rows={church.visit.firstDay} noun="처음 오시는 날 안내" blank={() => ({ title: '', text: '' })} onChange={(firstDay) => set('visit', { firstDay })}>
          {(row, change) => (
            <>
              <TextInput label="제목" value={row.title} onChange={(title) => change({ title })} />
              <TextInput label="내용" value={row.text} onChange={(text) => change({ text })} />
            </>
          )}
        </RowsEditor>
        <RowsEditor rows={church.visit.guides} noun="질문" blank={() => ({ title: '', text: '' })} onChange={(guides) => set('visit', { guides })}>
          {(guide, change) => (
            <>
              <TextInput label="질문" value={guide.title} onChange={(title) => change({ title })} />
              <TextInput label="답" multiline value={guide.text} onChange={(text) => change({ text })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="담임목사" description="이름과 인사말을 모두 적으면 첫 방문 안내에 소개가 나옵니다. 사진은 선택입니다.">
        <ImageField label="사진" image={church.pastor.image} removable onChange={(image) => set('pastor', { image })} />
        <TextInput label="이름" value={church.pastor.name} onChange={(name) => set('pastor', { name })} />
        <TextInput label="인사말" multiline value={church.pastor.message} onChange={(message) => set('pastor', { message })} />
      </AdminSection>

      <AdminSection title="다음세대">
        <RowsEditor rows={church.departments} noun="부서" blank={() => ({ name: '', ages: '', time: '', place: '', text: '', image: church.visit.image })} onChange={(departments) => set('departments', departments)}>
          {(department, change) => (
            <>
              <TextInput label="부서" value={department.name} onChange={(name) => change({ name })} />
              <TextInput label="나이" value={department.ages} onChange={(ages) => change({ ages })} />
              <TextInput label="모이는 시간" value={department.time} onChange={(time) => change({ time })} />
              <TextInput label="장소" value={department.place} onChange={(place) => change({ place })} />
              <TextInput label="소개" multiline value={department.text} onChange={(text) => change({ text })} />
              <ImageField label="사진" image={department.image} onChange={(image) => image && change({ image })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="오시는 길">
        <TextInput label="주소" value={church.location.address} onChange={(address) => set('location', { address })} />
        <TextInput label="지도 주소" value={church.location.mapUrl} placeholder="https://" helperText="지도 앱에서 공유 주소를 붙여 넣으면 ‘지도 앱에서 열기’가 생겨요." onChange={(mapUrl) => set('location', { mapUrl })} />
        <ImageField label="약도" image={church.location.map} onChange={(map) => map && set('location', { map })} />
        <RowsEditor rows={church.location.guides} noun="안내" blank={() => ({ title: '', text: '' })} onChange={(guides) => set('location', { guides })}>
          {(guide, change) => (
            <>
              <TextInput label="제목" value={guide.title} onChange={(title) => change({ title })} />
              <TextInput label="내용" multiline value={guide.text} onChange={(text) => change({ text })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="헌금과 연락처">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="은행" value={church.offering.bank} onChange={(bank) => set('offering', { bank })} />
          <TextInput label="계좌번호" value={church.offering.account} onChange={(account) => set('offering', { account })} />
          <TextInput label="예금주" value={church.offering.holder} onChange={(holder) => set('offering', { holder })} />
          <TextInput label="헌금 안내" multiline value={church.offering.note} onChange={(note) => set('offering', { note })} />
          <TextInput label="전화" value={church.contact.phone} onChange={(phone) => set('contact', { phone })} />
          <TextInput label="전화 받는 시간" value={church.contact.hours} onChange={(hours) => set('contact', { hours })} />
          <TextInput label="이메일" value={church.contact.email} onChange={(email) => set('contact', { email })} />
          <TextInput label="고유번호" value={church.contact.registration} onChange={(registration) => set('contact', { registration })} />
        </div>
      </AdminSection>

      <div className="sticky bottom-0 -mx-5 flex items-center justify-end gap-4 border-t border-border bg-background/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        {error ? <p role="alert" className="text-label font-medium text-destructive">{error}</p> : null}
        <Button type="submit" disabled={saving} className="h-12 px-8">{saving ? '저장하는 중…' : '저장'}</Button>
      </div>
    </form>
  )
}
