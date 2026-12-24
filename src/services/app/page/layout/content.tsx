'use client'

import { useChurch } from '@/services/app/state/church'
import { Footer } from './footer'
import { Header } from './header'
import { QuickBar } from './quick-bar'

export function AppContent({ children }: { children: React.ReactNode }) {
  const church = useChurch((state) => ({ info: state.info.suspend() }))
  if (!church.info.data) return null
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-toast rounded-lg bg-primary px-5 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        본문으로 바로 가기
      </a>
      <Header church={church.info.data} />
      <main id="main" className="flex-1">{children}</main>
      <Footer church={church.info.data} />
      <QuickBar />
    </div>
  )
}
