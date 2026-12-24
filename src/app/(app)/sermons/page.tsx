import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { GridBones } from "@/services/app/_components"
import Sermons from "@/services/app/page/sermons"

export const metadata: Metadata = buildMetadata({
  title: "설교",
  description: "지난 주일과 수요예배 말씀을 다시 들어 보세요.",
  path: "/sermons",
})

export default function Page() {
  return (
    <Suspense fallback={<GridBones />}>
      <Sermons />
    </Suspense>
  )
}
