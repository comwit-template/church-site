'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { ArrowDownIcon, ArrowUpIcon, FileTextIcon, ImageIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { useAdminMedia } from '@/services/admin/state/media'

const IMAGES = 'image/png,image/jpeg,image/webp'

/** 파일 고르기 버튼. 고르면 곧바로 넘겨준다. */
function PickButton({ accept, multiple, busy, onFiles, children }: { accept: string; multiple?: boolean; busy: boolean; onFiles(files: File[]): void; children: React.ReactNode }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(event) => {
          const files = [...(event.target.files ?? [])]
          event.target.value = ''
          if (files.length) onFiles(files)
        }}
      />
      <Button type="button" variant="outline" disabled={busy} onClick={() => input.current?.click()} className="h-11 bg-card">
        {busy ? '올리는 중…' : children}
      </Button>
    </>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-label font-semibold">{label}</p>
      {children}
      {error ? <p role="alert" className="text-caption text-destructive">{error}</p> : null}
    </div>
  )
}

export function ImageField({ label, image, onChange, error, removable, className }: { label: string; image: ImageAsset | null; onChange(image: ImageAsset | null): void; error?: string; removable?: boolean; className?: string }) {
  const media = useAdminMedia((state) => ({ busy: state.uploading > 0, actions: state.actions }))
  return (
    <Field label={label} error={error}>
      <div className="flex flex-wrap items-end gap-3">
        {image ? (
          <img src={image.thumb ?? image.url} alt="" className={cn('h-28 w-auto max-w-full rounded-lg border border-border object-cover', className)} />
        ) : (
          <span className="grid h-28 w-40 place-items-center rounded-lg bg-secondary text-muted-foreground">
            <ImageIcon className="size-7" />
          </span>
        )}
        <PickButton
          accept={IMAGES}
          busy={media.busy}
          onFiles={async ([file]) => {
            const uploaded = await media.actions.uploadImage(file)
            if (uploaded) onChange(uploaded)
          }}
        >
          {image ? '사진 바꾸기' : '사진 고르기'}
        </PickButton>
        {removable && image ? (
          <Button type="button" variant="ghost" className="h-11" onClick={() => onChange(null)}>
            사진 빼기
          </Button>
        ) : null}
      </div>
    </Field>
  )
}

/** 여러 장. 순서를 바꾸고 뺄 수 있다. */
export function ImagesField({ label, images, onChange, error }: { label: string; images: ImageAsset[]; onChange(images: ImageAsset[]): void; error?: string }) {
  const media = useAdminMedia((state) => ({ busy: state.uploading > 0, actions: state.actions }))
  return (
    <Field label={`${label} ${images.length}장`} error={error}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, index) => (
          <li key={image.url} className="relative">
            <img src={image.thumb ?? image.url} alt={`${index + 1}번째`} className="aspect-[4/3] w-full rounded-lg border border-border bg-secondary object-cover" />
            <span className="mt-1 flex justify-between">
              <RowButtons index={index} count={images.length} name={`${index + 1}번째 사진`} onMove={(to) => onChange(moved(images, index, to))} onRemove={() => onChange(images.filter((_, i) => i !== index))} />
            </span>
          </li>
        ))}
      </ul>
      <PickButton
        accept={IMAGES}
        multiple
        busy={media.busy}
        onFiles={async (files) => {
          // 한 장씩 올려 휴대폰에서도 메모리를 넘지 않게 한다.
          const added: ImageAsset[] = []
          for (const file of files) {
            const image = await media.actions.uploadImage(file)
            if (image) added.push(image)
          }
          if (added.length) onChange([...images, ...added])
        }}
      >
        사진 더하기
      </PickButton>
    </Field>
  )
}

export function PdfField({ file, onChange, error }: { file: { url: string; name: string } | null; onChange(file: { url: string; name: string } | null): void; error?: string }) {
  const media = useAdminMedia((state) => ({ busy: state.uploading > 0, actions: state.actions }))
  return (
    <Field label="주보 PDF" error={error}>
      {file ? (
        <p className="flex items-center gap-2 text-label">
          <FileTextIcon className="size-5 shrink-0 text-primary" />
          <Link href={file.url} prefetch={false} target="_blank" rel="noreferrer" className="min-w-0 truncate underline-offset-4 hover:underline">{file.name}</Link>
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>빼기</Button>
        </p>
      ) : null}
      <PickButton
        accept="application/pdf"
        busy={media.busy}
        onFiles={async ([picked]) => {
          const uploaded = await media.actions.uploadPdf(picked)
          if (uploaded) onChange(uploaded)
        }}
      >
        {file ? 'PDF 바꾸기' : 'PDF 고르기'}
      </PickButton>
    </Field>
  )
}

export function moved<T>(list: T[], from: number, to: number): T[] {
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

export function RowButtons({ index, count, name, onMove, onRemove }: { index: number; count: number; name: string; onMove(to: number): void; onRemove(): void }) {
  return (
    <span className="flex shrink-0">
      <Button type="button" variant="ghost" size="icon" disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`${name} 앞으로`}>
        <ArrowUpIcon />
      </Button>
      <Button type="button" variant="ghost" size="icon" disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`${name} 뒤로`}>
        <ArrowDownIcon />
      </Button>
      <Button type="button" variant="ghost" size="icon" onClick={onRemove} aria-label={`${name} 빼기`}>
        <Trash2Icon />
      </Button>
    </span>
  )
}
