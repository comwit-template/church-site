'use client'

import { NEWS_CATEGORIES, newsSchema, type NewsInput } from '@/lib/church'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { Label } from '@/lib/components/ui/label'
import { TextField } from '@/lib/components/ui/text-field'
import { ToolbarEditor } from '@/lib/components/ui/toolbar-editor'
import { ImageField, PickChips } from '@/services/admin/_components'
import { ContentPage, type FormProps } from './content-page'
import { today } from './today'

function NewsForm({ value, set, errors }: FormProps<'news'>) {
  return (
    <>
      <TextField label="제목" required error={errors.title}>
        <Input value={value.title} onChange={(event) => set({ title: event.target.value })} className="h-11 bg-card" />
      </TextField>
      <PickChips label="종류" options={NEWS_CATEGORIES} value={value.category} onChange={(category) => set({ category })} />
      <TextField label="날짜" required error={errors.postedOn}>
        <Input type="date" value={value.postedOn} onChange={(event) => set({ postedOn: event.target.value })} className="h-11 bg-card" />
      </TextField>
      <div className="space-y-2">
        <p id="news-body" className="text-label font-semibold">내용</p>
        <ToolbarEditor defaultValue={value.body} onChange={(body) => set({ body })} toolbar={['bold', 'heading2', 'bulletList', 'orderedList', 'link']} aria-labelledby="news-body" className="bg-card" />
        {errors.body ? <p role="alert" className="text-caption text-destructive">{errors.body}</p> : null}
      </div>
      <ImageField label="사진" image={value.image} onChange={(image) => set({ image })} removable />
      <Label className="flex min-h-11 items-center gap-3 text-label font-medium">
        <Checkbox checked={value.pinned} onCheckedChange={(pinned) => set({ pinned })} />
        목록 맨 위에 두기
      </Label>
    </>
  )
}

const blank = (): NewsInput => ({ title: '', category: NEWS_CATEGORIES[0], body: '', image: null, postedOn: today(), pinned: false })

export default function AdminNews() {
  return (
    <ContentPage
      kind="news"
      title="소식"
      noun="소식"
      schema={newsSchema}
      blank={blank}
      row={(item) => ({ image: item.image, meta: `${item.category}${item.pinned ? ' · 맨 위에 둠' : ''}` })}
      Form={NewsForm}
    />
  )
}
