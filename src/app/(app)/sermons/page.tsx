import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { GridBones } from "@/services/app/_components"
import Sermons from "@/services/app/page/sermons"

export const metadata: Metadata = buildMetadata({
  title: "설교",
  description: "주일예배와 수요예배, 특별예배의 설교 본문과 요약입니다.",
  path: "/sermons",
})

export default function Page() {
  return (
    <Suspense fallback={<GridBones />}>
      <Sermons />
    </Suspense>
  )
}
