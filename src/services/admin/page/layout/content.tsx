'use client'

import {
  FileTextIcon,
  HouseIcon,
  ImageIcon,
  InboxIcon,
  MegaphoneIcon,
  PlayIcon,
  UserRoundCogIcon,
} from '@comwit/ui/icons'

import { BrandMark } from '@/lib/components/brand-mark'
import { adminRoutes } from '@/lib/admin-routes'
import { useAdminUser } from '@/services/admin/state/user'
import { AdminShell, type AdminNavGroup } from '@/services/admin/_components'

const navGroups: AdminNavGroup[] = [
  {
    label: '올리기',
    items: [
      { label: '설교', href: adminRoutes.dashboard, icon: PlayIcon },
      { label: '주보', href: adminRoutes.bulletins, icon: FileTextIcon },
      { label: '소식', href: adminRoutes.news, icon: MegaphoneIcon },
      { label: '사진첩', href: adminRoutes.albums, icon: ImageIcon },
    ],
  },
  {
    label: '들어온 것',
    items: [{ label: '새가족·기도', href: adminRoutes.requests, icon: InboxIcon }],
  },
  {
    label: '설정',
    items: [
      { label: '교회 정보', href: adminRoutes.church, icon: HouseIcon },
      { label: '내 계정', href: adminRoutes.account, icon: UserRoundCogIcon },
    ],
  },
]

const adminBrand = (
  <span className="flex items-center gap-2 text-primary">
    <BrandMark size={32} />
    <span className="text-title-md leading-none font-bold text-foreground">교회 관리</span>
  </span>
)

/** Keep user subscriptions and UI in children of the hydration adapter. */
export function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode
}) {
  const adminUser = useAdminUser((state) => ({
    me: state.me.data,
    actions: state.actions,
  }))

  async function handleSignOut() {
    await adminUser.actions.signOut()
  }

  if (!adminUser.me) return null

  return (
    <AdminShell
      brand={adminBrand}
      navGroups={navGroups}
      homeHref={adminRoutes.dashboard}
      onSignOut={handleSignOut}
      breadcrumbRoot="관리"
    >
      {children}
    </AdminShell>
  )
}
