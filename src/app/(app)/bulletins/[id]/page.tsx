import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { findForMetadata } from "@/lib/church-metadata"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import { BulletinDetail } from "@/services/app/page/bulletins/detail"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const item = await findForMetadata("findBulletin", id)
  if (!item) return { title: "주보", robots: { index: false, follow: false } }
  return buildMetadata({
    title: item.title,
    description: item.dateLabel,
    path: `/bulletins/${id}`,
    ogImage: undefined,
  })
}

// 본문은 정적이다. 화면 데이터는 상세 컴포넌트가 주소의 id 로 읽는다(src/app/.ai.md → Data routes).
export default function Page() {
  return (
    <>
      <Suspense fallback={<PageBones />}>
        <BulletinDetail />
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
