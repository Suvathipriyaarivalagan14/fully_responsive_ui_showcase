import { breakpointLabels } from '../../lib/breakpoints'
import Badge from '../ui/Badge'
import useBreakpoint from './useBreakpoint'

export default function BreakpointBadge() {
  const { width, name } = useBreakpoint()

  return (
    <Badge tone="neutral" title={`Viewport width: ${width}px`}>
      {name.toUpperCase()} · {breakpointLabels[name]} · {width}px
    </Badge>
  )
}
