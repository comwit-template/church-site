import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { findForMetadata } from "@/lib/church-metadata"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import NewsDetail from "@/services/app/page/news-detail"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const item = await findForMetadata("findNewsItem", id)
  if (!item) return { title: "소식", robots: { index: false, follow: false } }
  return buildMetadata({
    title: item.title,
    description: item.body.replace(/[*#>\n-]+/g, " ").trim().slice(0, 120),
    path: `/news/${id}`,
    ogImage: item.image?.url,
    type: "article",
  })
}

// 본문은 정적이다. 화면 데이터는 상세 컴포넌트가 주소의 id 로 읽는다(src/app/.ai.md → Data routes).
export default function Page() {
  return (
    <>
      <Suspense fallback={<PageBones />}>
        <NewsDetail />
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
