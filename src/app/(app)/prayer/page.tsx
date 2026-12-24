import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import Prayer from "@/services/app/page/prayer"

export const metadata: Metadata = buildMetadata({
  title: "기도 요청",
  description: "기도 제목을 남겨 주시면 함께 기도할게요.",
  path: "/prayer",
})

export default function Page() {
  return <Prayer />
}
