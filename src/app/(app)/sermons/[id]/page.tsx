import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { findForMetadata } from "@/lib/church-metadata"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import SermonDetail from "@/services/app/page/sermon-detail"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const item = await findForMetadata("findSermon", id)
  if (!item) return { title: "설교", robots: { index: false, follow: false } }
  return buildMetadata({
    title: item.title,
    description: `${item.scripture}, ${item.preacher}`,
    path: `/sermons/${id}`,
    ogImage: item.image.url,
    type: "article",
  })
}

// 본문은 정적이다. 화면 데이터는 상세 컴포넌트가 주소의 id 로 읽는다(src/app/.ai.md → Data routes).
export default function Page() {
  return (
    <>
      <Suspense fallback={<PageBones />}>
        <SermonDetail />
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
