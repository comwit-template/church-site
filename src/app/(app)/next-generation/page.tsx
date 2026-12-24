import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import NextGeneration from "@/services/app/page/next-generation"

export const metadata: Metadata = buildMetadata({
  title: "다음세대",
  description: "영아부부터 청년부까지 모이는 시간과 장소.",
  path: "/next-generation",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <NextGeneration />
    </Suspense>
  )
}
