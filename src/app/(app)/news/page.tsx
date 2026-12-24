import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import NewsList from "@/services/app/page/news"

export const metadata: Metadata = buildMetadata({
  title: "소식",
  description: "예배 변경, 모임, 봉사 모집 소식.",
  path: "/news",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <NewsList />
    </Suspense>
  )
}
