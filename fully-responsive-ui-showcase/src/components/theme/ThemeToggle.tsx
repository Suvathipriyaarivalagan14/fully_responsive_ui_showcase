import Button from '../ui/Button'
import type { ThemeMode } from '../../lib/theme'

export default function ThemeToggle({
  mode,
  onToggle,
}: {
  mode: ThemeMode
  onToggle: () => void
}) {
  return (
    <Button variant="ghost" size="sm" onClick={onToggle} aria-label="Toggle theme">
      {mode === 'dark' ? 'Dark' : 'Light'}
    </Button>
  )
}
