import type { ReactNode } from 'react'
import useInView from './useInView'

export default function Reveal({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12 })
  const cn = ['reveal', inView ? 'revealIn' : 'revealOut', className].filter(Boolean).join(' ')

  return (
    <div ref={ref} className={cn}>
      {children}
    </div>
  )
}
