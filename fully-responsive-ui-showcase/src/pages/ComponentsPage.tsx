import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Skeleton from '../components/ui/Skeleton'

export default function ComponentsPage() {
  return (
    <div className="container page">
      <header className="pageHeader">
        <h1 className="h1">Components</h1>
        <p className="lead">
          A small set of building blocks: cards, buttons, badges, and code blocks. They’re styled
          to be responsive and motion-friendly by default.
        </p>
      </header>

      <section className="grid2">
        <Card>
          <h2 className="h2">Buttons</h2>
          <div className="stackRow wrap">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
          </div>
          <p className="muted">
            Buttons use subtle transitions and high-contrast focus rings for keyboard navigation.
          </p>
        </Card>

        <Card>
          <h2 className="h2">Badges</h2>
          <div className="stackRow wrap">
            <Badge tone="primary">Primary</Badge>
            <Badge tone="neutral">Neutral</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="warning">Warning</Badge>
          </div>
          <p className="muted">Use badges to label state, context, or filters in compact UI.</p>
        </Card>
      </section>

      <section className="grid3">
        <Card>
          <h2 className="h2">Card layout</h2>
          <p className="muted">
            Cards stack on mobile and flow into responsive grids at larger breakpoints.
          </p>
          <div className="miniStat">
            <span className="miniStatLabel">Spacing</span>
            <span className="miniStatValue">Fluid</span>
          </div>
          <div className="miniStat">
            <span className="miniStatLabel">Radius</span>
            <span className="miniStatValue">Consistent</span>
          </div>
        </Card>
        <Card>
          <h2 className="h2">Forms (starter)</h2>
          <label className="label">
            Email
            <input className="input" placeholder="you@example.com" inputMode="email" />
          </label>
          <label className="label">
            Message
            <textarea className="input" rows={4} placeholder="Type a short note…" />
          </label>
          <div className="stackRow">
            <Button size="sm">Send</Button>
            <Button size="sm" variant="ghost">
              Reset
            </Button>
          </div>
        </Card>
        <Card>
          <h2 className="h2">Focus + motion</h2>
          <p className="muted">
            All controls have visible focus styles, and animations respect{' '}
            <code>prefers-reduced-motion</code>.
          </p>
          <div className="divider" />
          <p className="muted">Try tabbing through the controls on this page.</p>
        </Card>
        <Card>
          <h2 className="h2">Loading skeletons</h2>
          <p className="muted">Use skeletons for perceived performance while content loads.</p>
          <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
            <Skeleton style={{ height: 14, width: '45%' }} />
            <Skeleton style={{ height: 10, width: '90%' }} />
            <Skeleton style={{ height: 10, width: '76%' }} />
          </div>
        </Card>
      </section>
    </div>
  )
}
