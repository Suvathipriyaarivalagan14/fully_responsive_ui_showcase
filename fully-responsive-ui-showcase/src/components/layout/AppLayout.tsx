import type { ReactNode } from 'react'
import Footer from './Footer'
import Navbar from './Navbar'
import AnimatedOutlet from '../motion/AnimatedOutlet'

export default function AppLayout({ rightSlot }: { rightSlot?: ReactNode }) {
  return (
    <div className="appShell">
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <Navbar rightSlot={rightSlot} />
      <main id="main" className="appMain">
        <AnimatedOutlet />
      </main>
      <Footer />
    </div>
  )
}
