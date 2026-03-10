import type { DeviceMode } from './devicePresets'
import { devicePresets } from './devicePresets'

export default function DeviceSwitcher({
  mode,
  onChange,
}: {
  mode: DeviceMode
  onChange: (mode: DeviceMode) => void
}) {
  const buttons: Array<{ key: DeviceMode; label: string }> = [
    { key: 'auto', label: 'Auto' },
    { key: 'mobile', label: devicePresets.mobile.label },
    { key: 'tablet', label: devicePresets.tablet.label },
    { key: 'laptop', label: devicePresets.laptop.label },
    { key: 'desktop', label: devicePresets.desktop.label },
  ]

  return (
    <div className="segmented" role="group" aria-label="Device preview mode">
      {buttons.map((b) => (
        <button
          key={b.key}
          type="button"
          className={b.key === mode ? 'segment active' : 'segment'}
          onClick={() => onChange(b.key)}
        >
          {b.label}
        </button>
      ))}
    </div>
  )
}
