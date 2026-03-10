import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

export default function NotFoundPage() {
  return (
    <div className="container page">
      <Card>
        <h1 className="h1">404</h1>
        <p className="lead">That page doesn’t exist.</p>
        <Link to="/" className="linkAsBtn">
          <Button>Go Home</Button>
        </Link>
      </Card>
    </div>
  )
}
