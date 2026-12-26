import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import Prayer from "@/services/app/page/prayer"

export const metadata: Metadata = buildMetadata({
  title: "기도 요청",
  description: "기도 제목과 함께 기도할 분을 선택할 수 있습니다.",
  path: "/prayer",
})

export default function Page() {
  return <Prayer />
}
