import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Bulletins from "@/services/app/page/bulletins"

export const metadata: Metadata = buildMetadata({
  title: "주보",
  description: "이번 주 주보와 지난 주보.",
  path: "/bulletins",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Bulletins />
    </Suspense>
  )
}
