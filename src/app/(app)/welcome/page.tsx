import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Welcome from "@/services/app/page/welcome"

export const metadata: Metadata = buildMetadata({
  title: "처음 오신 분",
  description: "예배 순서와 주차, 아이와 함께 오는 방법을 미리 알려 드려요.",
  path: "/welcome",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Welcome />
    </Suspense>
  )
}
