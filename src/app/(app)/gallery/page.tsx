import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { GridBones } from "@/services/app/_components"
import Gallery from "@/services/app/page/gallery"

export const metadata: Metadata = buildMetadata({
  title: "사진첩",
  description: "함께 웃고 예배한 날들의 사진.",
  path: "/gallery",
})

export default function Page() {
  return (
    <Suspense fallback={<GridBones />}>
      <Gallery />
    </Suspense>
  )
}
