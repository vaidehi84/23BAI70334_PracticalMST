import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page notfound">
      <div className="notfound-box">
        <div className="notfound-emoji">🔍</div>
        <h1 className="notfound-code">404</h1>
        <h2>Page Not Found</h2>
        <p>This route doesn't exist — yet!</p>
        <Link to="/" className="btn btn-primary">← Go Home</Link>
      </div>
    </main>
  )
}
