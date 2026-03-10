import type { CSSProperties } from 'react'

export default function Skeleton({
  className,
  style,
}: {
  className?: string
  style?: CSSProperties
}) {
  const cn = ['skeleton', className].filter(Boolean).join(' ')
  return <div className={cn} style={style} aria-hidden="true" />
}
