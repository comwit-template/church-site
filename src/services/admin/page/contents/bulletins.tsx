'use client'

import { bulletinSchema, type BulletinInput } from '@/lib/church'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { ImagesField, PdfField } from '@/services/admin/_components'
import { ContentPage, type FormProps } from './content-page'
import { today } from './today'

function BulletinForm({ value, set, errors }: FormProps<'bulletin'>) {
  return (
    <>
      <TextField label="제목" required error={errors.title}>
        <Input value={value.title} onChange={(event) => set({ title: event.target.value })} placeholder="대림절 넷째 주일 주보" className="h-11 bg-card" />
      </TextField>
      <TextField label="날짜" required error={errors.issuedOn}>
        <Input type="date" value={value.issuedOn} onChange={(event) => set({ issuedOn: event.target.value })} className="h-11 bg-card" />
      </TextField>
      <PdfField file={value.file} onChange={(file) => set({ file })} error={errors.file} />
      <ImagesField label="주보 사진" images={value.pages} onChange={(pages) => set({ pages })} error={errors.pages} />
    </>
  )
}

const blank = (): BulletinInput => ({ title: '', issuedOn: today(), pages: [], file: null })

export default function AdminBulletins() {
  return (
    <ContentPage
      kind="bulletin"
      title="주보"
      noun="주보"
      schema={bulletinSchema}
      blank={blank}
      row={(item) => ({ image: item.pages[0] ?? null, portrait: true, meta: [item.pages.length ? `사진 ${item.pages.length}장` : '', item.file ? 'PDF' : ''].filter(Boolean).join(' · ') })}
      Form={BulletinForm}
    />
  )
}
