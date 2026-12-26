import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import Register from "@/services/app/page/register"

export const metadata: Metadata = buildMetadata({
  title: "새가족 등록",
  description: "새가족 안내를 원하시는 분을 위한 등록 양식입니다.",
  path: "/welcome/register",
})

export default function Page() {
  return <Register />
}
