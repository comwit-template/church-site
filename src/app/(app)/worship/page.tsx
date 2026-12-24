import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Worship from "@/services/app/page/worship"

export const metadata: Metadata = buildMetadata({
  title: "예배 안내",
  description: "주일과 주중 예배 시간, 예배 순서, 헌금 안내.",
  path: "/worship",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Worship />
    </Suspense>
  )
}
