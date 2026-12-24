import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"
import Register from "@/services/app/page/register"

export const metadata: Metadata = buildMetadata({
  title: "새가족 등록",
  description: "오시기 전에 알려 주시면 문 앞에서 기다릴게요.",
  path: "/welcome/register",
})

export default function Page() {
  return <Register />
}
