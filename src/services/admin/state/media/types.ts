import type { ImageAsset } from '@/lib/image'

export type AdminMediaState = { uploading: number }
export type AdminMediaActions = {
  /** 사진을 줄여 올린다. 실패하면 이유를 알리고 null. */
  uploadImage(file: File): Promise<ImageAsset | null>
  /** 주보 PDF 를 그대로 올린다. */
  uploadPdf(file: File): Promise<{ url: string; name: string } | null>
}
