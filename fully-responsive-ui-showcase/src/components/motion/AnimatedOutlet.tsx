import { Outlet, useLocation } from 'react-router-dom'

export default function AnimatedOutlet() {
  const location = useLocation()
  return (
    <div key={location.pathname} className="pageTransition">
      <Outlet />
    </div>
  )
}
