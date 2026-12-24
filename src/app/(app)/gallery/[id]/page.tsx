import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { findForMetadata } from "@/lib/church-metadata"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import AlbumDetail from "@/services/app/page/album"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const item = await findForMetadata("findAlbum", id)
  if (!item) return { title: "사진첩", robots: { index: false, follow: false } }
  return buildMetadata({
    title: item.title,
    description: item.dateLabel,
    path: `/gallery/${id}`,
    ogImage: item.photos[0].url,
  })
}

// 본문은 정적이다. 화면 데이터는 상세 컴포넌트가 주소의 id 로 읽는다(src/app/.ai.md → Data routes).
export default function Page() {
  return (
    <>
      <Suspense fallback={<PageBones />}>
        <AlbumDetail />
      </Suspense>
      <Suspense>
        <Connection />
      </Suspense>
    </>
  )
}

async function Connection() {
  await connection()
  return null
}
