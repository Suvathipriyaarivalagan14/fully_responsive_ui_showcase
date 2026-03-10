import type { ReactNode } from 'react'

type Tone = 'neutral' | 'primary' | 'success' | 'warning'

export default function Badge({
  children,
  tone = 'primary',
  title,
}: {
  children: ReactNode
  tone?: Tone
  title?: string
}) {
  return (
    <span className={`badge badge-${tone}`} title={title}>
      {children}
    </span>
  )
}
