import type { CSSProperties, ReactNode } from 'react'

export default function DeviceFrame({
  title,
  width,
  children,
}: {
  title?: string
  width?: number | 'auto'
  children: ReactNode
}) {
  const style =
    typeof width === 'number'
      ? ({ ['--frameWidth' as string]: `${width}px` } as CSSProperties)
      : undefined

  return (
    <div className="deviceFrame" style={style}>
      <div className="deviceFrameTop">
        <div className="deviceDots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="deviceTitle">{title ?? 'Live Preview'}</div>
        <div className="deviceSpacer" aria-hidden="true" />
      </div>
      <div className="deviceViewport">
        <div className="previewSurface">{children}</div>
      </div>
    </div>
  )
}
