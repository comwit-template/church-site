'use client'

import { albumSchema, type AlbumInput } from '@/lib/church'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { ImagesField } from '@/services/admin/_components'
import { ContentPage, type FormProps } from './content-page'
import { today } from './today'

function AlbumForm({ value, set, errors }: FormProps<'album'>) {
  return (
    <>
      <TextField label="제목" required error={errors.title}>
        <Input value={value.title} onChange={(event) => set({ title: event.target.value })} className="h-11 bg-card" />
      </TextField>
      <TextField label="찍은 날" required error={errors.takenOn}>
        <Input type="date" value={value.takenOn} onChange={(event) => set({ takenOn: event.target.value })} className="h-11 bg-card" />
      </TextField>
      <ImagesField label="사진" images={value.photos} onChange={(photos) => set({ photos })} error={errors.photos} />
    </>
  )
}

const blank = (): AlbumInput => ({ title: '', takenOn: today(), photos: [] })

export default function AdminAlbums() {
  return (
    <ContentPage
      kind="album"
      title="사진첩"
      noun="앨범"
      schema={albumSchema}
      blank={blank}
      row={(item) => ({ image: item.photos[0], meta: `사진 ${item.photos.length}장` })}
      Form={AlbumForm}
    />
  )
}
