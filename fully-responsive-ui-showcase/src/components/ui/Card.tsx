import type { ReactNode } from 'react'

export default function Card({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const cn = ['card', className].filter(Boolean).join(' ')
  return <section className={cn}>{children}</section>
}
