/** 언덕 위에 불 켜진 작은 집. 색은 글자색을 따른다. */
export function BrandMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className={className}>
      <path fill="currentColor" d="M1 36C6.500 26 13 22.500 20 22.500S33.500 26 39 36Z" />
      <path fill="currentColor" d="M12 25V14.500L20 7.500L28 14.500V25Z" />
      <path fill="currentColor" d="M19.250 2H20.750V4.200H22.600V5.600H20.750V9H19.250V5.600H17.400V4.200H19.250Z" />
      <path fill="var(--brand-foreground, #fff)" d="M17.200 25V18.800A2.800 2.800 0 0 1 22.800 18.800V25Z" />
    </svg>
  )
}
