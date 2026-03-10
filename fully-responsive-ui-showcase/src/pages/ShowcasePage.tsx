import { useMemo, useState } from 'react'
import BreakpointBadge from '../components/responsive/BreakpointBadge'
import DeviceFrame from '../components/preview/DeviceFrame'
import DeviceSwitcher from '../components/preview/DeviceSwitcher'
import PreviewDemo from '../components/preview/PreviewDemo'
import { devicePresets, type DeviceMode } from '../components/preview/devicePresets'
import Reveal from '../components/motion/Reveal'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

type PanelKey = 'overview' | 'layout' | 'motion' | 'checklist'

const panels: Array<{ key: PanelKey; title: string; subtitle: string }> = [
  { key: 'overview', title: 'Overview', subtitle: 'What this demo shows' },
  { key: 'layout', title: 'Adaptive Layout', subtitle: 'Sidebar ↔ tabs + grid reflow' },
  { key: 'motion', title: 'Transitions', subtitle: 'Smooth, subtle, respectful' },
  { key: 'checklist', title: 'Checklist', subtitle: 'Practical steps to apply' },
]

export default function ShowcasePage() {
  const [active, setActive] = useState<PanelKey>('overview')
  const [device, setDevice] = useState<DeviceMode>('auto')

  const content = useMemo(() => {
    switch (active) {
      case 'layout':
        return (
          <>
            <h3 className="h3">Adaptive layout in practice</h3>
            <p className="muted">
              On narrow screens, navigation becomes a horizontal tab row and the content stacks.
              At larger widths, it becomes a sidebar, giving content more horizontal room.
            </p>
            <div className="grid2">
              <Card className="soft">
                <h4 className="h4">Mobile</h4>
                <ul className="list">
                  <li>Single column content</li>
                  <li>Horizontal nav with scrolling</li>
                  <li>Touch-friendly tap targets</li>
                </ul>
              </Card>
              <Card className="soft">
                <h4 className="h4">Desktop</h4>
                <ul className="list">
                  <li>Two-column shell</li>
                  <li>Sticky sidebar for fast switching</li>
                  <li>Room for dense grids</li>
                </ul>
              </Card>
            </div>
          </>
        )
      case 'motion':
        return (
          <>
            <h3 className="h3">Smooth transitions</h3>
            <p className="muted">
              Try opening the mobile menu and switching tabs. Transitions are short, avoid large
              movement, and stop when <code>prefers-reduced-motion</code> is enabled.
            </p>
            <div className="stackRow wrap">
              <Button onClick={() => setActive('layout')} variant="secondary">
                See layout
              </Button>
              <Button onClick={() => setActive('checklist')} variant="ghost">
                Open checklist
              </Button>
            </div>
          </>
        )
      case 'checklist':
        return (
          <>
            <h3 className="h3">Conversion checklist</h3>
            <ol className="list numbered">
              <li>Start with a one-column mobile layout.</li>
              <li>Convert fixed widths to fluid containers and grids.</li>
              <li>Promote critical actions into thumb-reachable areas.</li>
              <li>Add breakpoint enhancements (not breakpoint requirements).</li>
              <li>Use subtle transitions; respect reduced motion.</li>
            </ol>
          </>
        )
      default:
        return (
          <>
            <h3 className="h3">What you’re looking at</h3>
            <p className="muted">
              This page is a small “UI lab”. It demonstrates responsive navigation, adaptive
              layout, and motion-friendly components — the same patterns you can apply to any React
              UI.
            </p>
            <div className="stackRow wrap">
              <BreakpointBadge />
            </div>
          </>
        )
    }
  }, [active])

  return (
    <div className="container page">
      <header className="pageHeader">
        <h1 className="h1">Showcase</h1>
        <p className="lead">Adaptive layout shell + responsive content area (mobile-first).</p>
      </header>

      <Reveal>
        <section className="card">
        <div className="showcaseTop">
          <div>
            <h2 className="h2">Live Screen Preview</h2>
            <p className="muted">
              Switch between Mobile / Tablet / Laptop / Desktop. The preview UI adapts automatically.
            </p>
          </div>
          <div className="stackRow wrap">
            <DeviceSwitcher mode={device} onChange={setDevice} />
            <BreakpointBadge />
          </div>
        </div>
        <DeviceFrame
          title={device === 'auto' ? 'Auto' : `${devicePresets[device].label} (${devicePresets[device].width}px)`}
          width={device === 'auto' ? 'auto' : devicePresets[device].width}
        >
          <PreviewDemo />
        </DeviceFrame>
        </section>
      </Reveal>

      <Reveal>
        <section className="grid2">
          <Card>
            <h2 className="h2">Layout comparison</h2>
            <p className="muted">Same UI at mobile width vs desktop width.</p>
            <DeviceFrame title="Mobile (390px)" width={devicePresets.mobile.width}>
              <PreviewDemo />
            </DeviceFrame>
          </Card>
          <Card>
            <h2 className="h2">Desktop comparison</h2>
            <p className="muted">Wider layout promotes sidebar + denser grid.</p>
            <DeviceFrame title="Desktop (1200px)" width={devicePresets.desktop.width}>
              <PreviewDemo />
            </DeviceFrame>
          </Card>
        </section>
      </Reveal>

      <section className="demoShell">
        <aside className="demoNav">
          <Card className="demoNavCard">
            <div className="demoNavTitle">Panels</div>
            <div className="demoNavLinks" role="tablist" aria-label="Showcase panels">
              {panels.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  className={p.key === active ? 'demoTab active' : 'demoTab'}
                  onClick={() => setActive(p.key)}
                  role="tab"
                  aria-selected={p.key === active}
                >
                  <span className="demoTabTitle">{p.title}</span>
                  <span className="demoTabSub">{p.subtitle}</span>
                </button>
              ))}
            </div>
          </Card>
        </aside>

        <section className="demoContent">
          <Card className="demoContentCard">{content}</Card>
          <div className="demoGrid">
            <Card className="soft">
              <h4 className="h4">Adaptive grid</h4>
              <p className="muted">This grid goes 1 → 2 → 3 columns as space increases.</p>
            </Card>
            <Card className="soft">
              <h4 className="h4">Touch targets</h4>
              <p className="muted">Buttons/links keep comfortable padding on small screens.</p>
            </Card>
            <Card className="soft">
              <h4 className="h4">Readable width</h4>
              <p className="muted">The container limits line length on large displays.</p>
            </Card>
          </div>
        </section>
      </section>
    </div>
  )
}
