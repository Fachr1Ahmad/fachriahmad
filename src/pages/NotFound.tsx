import { Link } from '../lib/router'

export function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="container-page pt-section-sm">
      <p className="section-label">404</p>
      <h1 id="not-found-title" className="section-title mt-4">
        Not found<span className="text-accent">.</span>
      </h1>
      <p className="mt-6 max-w-prose text-lead text-muted">This page does not exist, or it has moved.</p>
      <Link href="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </section>
  )
}
