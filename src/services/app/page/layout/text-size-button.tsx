'use client'

import { useSyncExternalStore } from 'react'
import { Button } from '@/lib/components/ui/button'
import { isLargeText, setLargeText } from '@/lib/text-size'
import { cn } from '@/lib/utils'

const watch = (update: () => void) => {
  const observer = new MutationObserver(update)
  observer.observe(document.documentElement, { attributeFilter: ['data-text'] })
  return () => observer.disconnect()
}

export function TextSizeButton({ className }: { className?: string }) {
  const large = useSyncExternalStore(watch, isLargeText, () => false)
  return (
    <Button
      type="button"
      variant="outline"
      aria-pressed={large}
      onClick={() => setLargeText(!large)}
      className={cn('h-12 bg-card/80 px-5', className)}
    >
      {large ? '글자 보통으로' : '글자 크게'}
    </Button>
  )
}
