import { useEffect, useMemo, useState } from 'react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Skeleton from '../ui/Skeleton'

type Tab = 'overview' | 'layout' | 'components' | 'settings'

const cards = [
  { title: 'Adaptive grid', text: '1 → 2 → 3 columns as space increases.' },
  { title: 'Micro-interactions', text: 'Hover lift + focus rings + subtle motion.' },
  { title: 'Readable typography', text: 'Fluid sizes with clamp for comfort.' },
  { title: 'Container queries', text: 'Preview responds to the device width.' },
  { title: 'Accessible nav', text: 'Tabs on small widths, sidebar on wide.' },
  { title: 'Skeletons', text: 'Loading placeholders for perceived performance.' },
]

export default function PreviewDemo() {
  const [tab, setTab] = useState<Tab>('overview')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!loading) return
    const t = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(t)
  }, [loading])

  const header = useMemo(
    () => (
      <div className="previewHeader">
        <div className="previewBrand">
          <span className="previewMark" aria-hidden="true" />
          <div>
            <div className="previewName">UI Preview</div>
            <div className="previewSub">Mobile-first · Adaptive</div>
          </div>
        </div>
        <div className="previewActions">
          <Button size="sm">Primary</Button>
          <Button size="sm" variant="secondary">
            Secondary
          </Button>
        </div>
      </div>
    ),
    [],
  )

  return (
    <div className="previewRoot">
      {header}

      <div className="previewShell">
        <nav className="previewNav" aria-label="Preview navigation">
          <div className="previewNavTitle">Sections</div>
          <div className="previewNavLinks" role="tablist" aria-label="Preview tabs">
            {(['overview', 'layout', 'components', 'settings'] as Tab[]).map((k) => (
              <button
                key={k}
                type="button"
                className={k === tab ? 'previewTab active' : 'previewTab'}
                onClick={() => setTab(k)}
                role="tab"
                aria-selected={k === tab}
              >
                {k[0]!.toUpperCase() + k.slice(1)}
              </button>
            ))}
          </div>
        </nav>

        <section className="previewContent" aria-live="polite">
          <Card className="soft previewHero">
            <div className="previewHeroTop">
              <Badge tone="primary">Auto-adapts</Badge>
              <Badge tone="neutral">Smooth motion</Badge>
            </div>
            <h3 className="previewH">Responsive Preview Area</h3>
            <p className="muted previewP">
              This mini UI uses container queries so it responds to the selected device width (not
              your browser window).
            </p>
          </Card>

          <div className="previewGrid">
            {loading
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="card soft">
                    <Skeleton style={{ height: 14, width: '45%', borderRadius: 10 }} />
                    <Skeleton style={{ height: 10, width: '90%', borderRadius: 10, marginTop: 10 }} />
                    <Skeleton style={{ height: 10, width: '78%', borderRadius: 10, marginTop: 8 }} />
                  </div>
                ))
              : cards.map((c) => (
                  <Card key={c.title} className="soft previewCard">
                    <h4 className="h4">{c.title}</h4>
                    <p className="muted">{c.text}</p>
                    <div className="stackRow wrap">
                      <Button size="sm" variant="ghost" onClick={() => setLoading(true)}>
                        Simulate load
                      </Button>
                      <span className="muted">Tab: {tab}</span>
                    </div>
                  </Card>
                ))}
          </div>
        </section>
      </div>
    </div>
  )
}
