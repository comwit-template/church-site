'use server'

import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { churchAction } from '@/server/church'
import { createPresignedUploadUrl } from '@/server/storage'
import type { AdminMediaAPI } from '../types'

const EXTENSIONS: Record<string, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'application/pdf': 'pdf',
}

const _prepare: AdminMediaAPI['prepare'] = (contentType) =>
  churchAction(async () => {
    await requireAdmin()
    const extension = EXTENSIONS[contentType]
    if (!extension) throw new ActionError('사진(jpg, png, webp)이나 PDF 만 올릴 수 있어요.')
    const { url, method, headers, publicUrl } = await createPresignedUploadUrl(
      `file.${extension}`,
      contentType,
      'church',
    )
    if (!publicUrl) throw new ActionError('사진 저장소가 아직 연결되지 않았어요.')
    return { url, method, headers, publicUrl }
  })

export const prepare = createAction(_prepare)
