'use client'

import { SERMON_SERVICES, sermonSchema, type SermonInput } from '@/lib/church'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'
import { ImageField, PickChips } from '@/services/admin/_components'
import { ContentPage, type FormProps } from './content-page'
import { today } from './today'

function SermonForm({ value, set, errors }: FormProps<'sermon'>) {
  return (
    <>
      <TextField label="제목" required error={errors.title}>
        <Input value={value.title} onChange={(event) => set({ title: event.target.value })} className="h-11 bg-card" />
      </TextField>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="성경" required error={errors.scripture} helperText="책과 장, 절만 적어 주세요.">
          <Input value={value.scripture} onChange={(event) => set({ scripture: event.target.value })} placeholder="요한복음 15:1-8" className="h-11 bg-card" />
        </TextField>
        <TextField label="설교자" required error={errors.preacher}>
          <Input value={value.preacher} onChange={(event) => set({ preacher: event.target.value })} className="h-11 bg-card" />
        </TextField>
      </div>
      <TextField label="날짜" required error={errors.preachedOn}>
        <Input type="date" value={value.preachedOn} onChange={(event) => set({ preachedOn: event.target.value })} className="h-11 bg-card" />
      </TextField>
      <PickChips label="예배" options={SERMON_SERVICES} value={value.service} onChange={(service) => set({ service })} />
      <TextField label="유튜브 주소" error={errors.youtubeUrl} helperText="유튜브에서 공유를 눌러 복사한 주소를 붙여 넣으세요.">
        <Input type="url" value={value.youtubeUrl} onChange={(event) => set({ youtubeUrl: event.target.value })} placeholder="https://youtu.be/" className="h-11 bg-card" />
      </TextField>
      <ImageField label="표지 사진" image={value.image.url ? value.image : null} onChange={(image) => image && set({ image })} error={errors.image && '표지 사진을 골라 주세요.'} />
      <TextField label="짧은 소개" error={errors.summary}>
        <Textarea value={value.summary} onChange={(event) => set({ summary: event.target.value })} className="bg-card" />
      </TextField>
    </>
  )
}

const blank = (): SermonInput => ({
  title: '', scripture: '', preacher: '', service: SERMON_SERVICES[0], preachedOn: today(), youtubeUrl: '', summary: '',
  image: { url: '', width: 1, height: 1 },
})

export default function AdminSermons() {
  return (
    <ContentPage
      kind="sermon"
      title="설교"
      noun="설교"
      schema={sermonSchema}
      blank={blank}
      row={(item) => ({ image: item.image, meta: `${item.scripture} · ${item.preacher} · ${item.service}${item.youtubeUrl ? '' : ' · 영상 주소 없음'}` })}
      Form={SermonForm}
    />
  )
}
