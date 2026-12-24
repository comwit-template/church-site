'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BrandMark } from '@/lib/components/brand-mark'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { adminCard } from '@/services/admin/_components'
import { useAdminUser } from '@/services/admin/state/user'

/** 관리자 공개 가입은 없다. 견본에서는 관리자를 여는 방법만 알려 준다. */
export default function AdminLogin() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-secondary px-6 py-12">
      <div className={cn(adminCard, 'w-full max-w-md p-8')}>
        <BrandMark size={44} className="mx-auto text-primary" />
        <h1 className="mt-4 text-center text-display-sm">관리자 로그인</h1>
        {sampleSite ? <SampleNotice /> : <LoginForm />}
      </div>
    </main>
  )
}

function SampleNotice() {
  return (
    <>
      <p className="mt-6 text-body text-pretty text-soft-foreground">
        지금은 견본 사이트라 관리자가 열리지 않아요. AI 채팅에 “DB 연동해줘”라고 말하면 견본이 관리자로 옮겨지고 여기서 로그인할 수 있어요.
      </p>
      <Button asChild className="mt-6 h-12 w-full">
        <Link href="/">사이트로 돌아가기</Link>
      </Button>
    </>
  )
}

function LoginForm() {
  const user = useAdminUser((state) => ({ busy: state.isLoading, actions: state.actions }))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    try {
      await user.actions.signIn({ email, password })
    } catch {
      setError('이메일이나 비밀번호가 맞지 않아요.')
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-5">
      <TextField label="이메일" required>
        <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className="h-12" />
      </TextField>
      <TextField label="비밀번호" required>
        <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" className="h-12" />
      </TextField>
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <Button type="submit" disabled={user.busy} className="h-12 w-full">{user.busy ? '로그인하는 중…' : '로그인'}</Button>
    </form>
  )
}
