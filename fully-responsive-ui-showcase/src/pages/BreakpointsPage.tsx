import BreakpointBadge from '../components/responsive/BreakpointBadge'
import Card from '../components/ui/Card'
import CodeBlock from '../components/ui/CodeBlock'
import { breakpointPixels } from '../lib/breakpoints'

const snippet = `/* Mobile-first */\n.cardGrid { display: grid; gap: 1rem; grid-template-columns: 1fr; }\n\n@media (min-width: 481px) { /* Tablet */\n  .cardGrid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n\n@media (min-width: 769px) { /* Laptop */\n  .cardGrid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}`

export default function BreakpointsPage() {
  return (
    <div className="container page">
      <header className="pageHeader">
        <h1 className="h1">Breakpoints</h1>
        <p className="lead">
          These defaults are a starting point. The main rule: design for the smallest layout first,
          then enhance as screen space grows.
        </p>
        <div className="stackRow">
          <BreakpointBadge />
        </div>
      </header>

      <section className="grid2">
        <Card>
          <h2 className="h2">Default steps</h2>
          <div className="tableWrap" role="region" aria-label="Breakpoint table">
            <table className="table">
              <thead>
                <tr>
                  <th>Label</th>
                  <th>Range</th>
                  <th>Typical device</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mobile</td>
                  <td>≤ {breakpointPixels.mobileMax}px</td>
                  <td>Phones</td>
                </tr>
                <tr>
                  <td>Tablet</td>
                  <td>{breakpointPixels.mobileMax + 1}px – {breakpointPixels.tabletMax}px</td>
                  <td>Tablets</td>
                </tr>
                <tr>
                  <td>Laptop</td>
                  <td>{breakpointPixels.tabletMax + 1}px – {breakpointPixels.laptopMax}px</td>
                  <td>Laptops</td>
                </tr>
                <tr>
                  <td>Desktop</td>
                  <td>≥ {breakpointPixels.desktopMin}px</td>
                  <td>Desktops</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="muted">
            Prefer fluid containers and flexible grids. Breakpoints should be enhancements, not
            hard requirements.
          </p>
        </Card>

        <Card>
          <h2 className="h2">Mobile-first CSS</h2>
          <p className="muted">
            Start with a single-column layout, then increase columns and spacing at larger widths.
          </p>
          <CodeBlock code={snippet} />
        </Card>
      </section>
    </div>
  )
}
