import { connection } from 'next/server'
import { user } from '@/services/app/api/user'
import { AppLayoutClient } from './client'

/** 교인 로그인은 아직 없다. 붙이게 되면 getMe 를 실제 세션으로 바꾼다. */
export async function AppLayout({ children }: { children: React.ReactNode }) {
  // 견본도 요청마다 그린다. 빌드 때 그려 두면 본문이 빠진 HTML 이 나간다.
  await connection()
  const initialUser = await user.getMe()
  return <AppLayoutClient initialUser={initialUser}>{children}</AppLayoutClient>
}
