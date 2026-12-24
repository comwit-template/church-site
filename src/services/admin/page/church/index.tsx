'use client'

import { Skeleton } from '@/lib/components/ui/skeleton'
import { AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminChurch } from '@/services/admin/state/church'
import { ChurchForm } from './church-form'

export default function AdminChurch() {
  const church = useAdminChurch((state) => ({ info: state.info.load(), saving: state.saving, actions: state.actions }))
  return (
    <AdminPage width="4xl">
      <AdminPageHeader title="교회 정보" />
      {church.info.isError ? <p role="alert" className="text-body text-destructive">{church.info.error}</p> : null}
      {church.info.data ? (
        <ChurchForm initial={church.info.data} saving={church.saving} onSave={church.actions.save} />
      ) : church.info.isError ? null : (
        <Skeleton className="h-96 w-full rounded-card" />
      )}
    </AdminPage>
  )
}
