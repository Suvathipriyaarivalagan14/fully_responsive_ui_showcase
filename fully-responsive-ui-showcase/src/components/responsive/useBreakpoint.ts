import { useEffect, useMemo, useState } from 'react'
import { getBreakpointName } from '../../lib/breakpoints'

type BreakpointState = {
  width: number
  name: ReturnType<typeof getBreakpointName>
}

function readState(): BreakpointState {
  const width = typeof window === 'undefined' ? 0 : window.innerWidth
  return { width, name: getBreakpointName(width) }
}

export default function useBreakpoint(): BreakpointState {
  const [state, setState] = useState<BreakpointState>(() => readState())

  useEffect(() => {
    let raf = 0
    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setState(readState()))
    }

    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return useMemo(() => state, [state])
}
