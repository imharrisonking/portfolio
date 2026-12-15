import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <section className="space-y-3">
      <h1 className="font-heading text-lg uppercase">Page not found</h1>
      <p className="text-muted text-sm">
        The page you requested does not exist.
      </p>
      <Link to="/" className="text-accent text-sm underline">
        Return home
      </Link>
    </section>
  )
}
