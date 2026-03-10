import { Link } from 'react-router-dom'
import BreakpointBadge from '../components/responsive/BreakpointBadge'
import Reveal from '../components/motion/Reveal'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

export default function HomePage() {
  return (
    <div className="container page">
      <Reveal>
        <section className="hero">
        <div className="heroTop">
          <Badge tone="primary">Mobile-first</Badge>
          <Badge tone="neutral">Adaptive layout</Badge>
          <Badge tone="neutral">Smooth transitions</Badge>
        </div>

        <h1 className="h1">Fully Responsive UI Showcase</h1>
        <p className="lead">
          Convert any React UI to a mobile-first design using breakpoints, adaptive layout, and
          motion that respects user preferences.
        </p>

        <div className="heroActions">
          <Link to="/showcase" className="linkAsBtn">
            <Button>Open Showcase</Button>
          </Link>
          <Link to="/breakpoints" className="linkAsBtn">
            <Button variant="secondary">View Breakpoints</Button>
          </Link>
        </div>

        <div className="heroMeta">
          <BreakpointBadge />
          <span className="muted">Tip: resize the window to see layout changes.</span>
        </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="grid3">
        <Card>
          <h2 className="h2">Breakpoints</h2>
          <p className="muted">
            Mobile-first breakpoints with a clear device mapping (Mobile · Tablet · Laptop · Desktop).
          </p>
          <Link className="textLink" to="/breakpoints">
            Learn breakpoints →
          </Link>
        </Card>
        <Card>
          <h2 className="h2">Adaptive Layout</h2>
          <p className="muted">
            Reflow navigation, grids, and side panels based on available space — not assumptions.
          </p>
          <Link className="textLink" to="/showcase">
            See adaptive demo →
          </Link>
        </Card>
        <Card>
          <h2 className="h2">Smooth Transitions</h2>
          <p className="muted">
            Subtle transitions (and reduced motion support) to make responsive changes feel natural.
          </p>
          <Link className="textLink" to="/components">
            Explore UI building blocks →
          </Link>
        </Card>
        </section>
      </Reveal>

      <Reveal>
        <section className="callout">
        <div>
          <h2 className="h2">Platform: Web App</h2>
          <p className="muted">
            Pages and components are intentionally small and composable so you can swap in your own
            UI quickly.
          </p>
        </div>
        <Link to="/components" className="linkAsBtn">
          <Button variant="ghost">Browse Components</Button>
        </Link>
        </section>
      </Reveal>
    </div>
  )
}
