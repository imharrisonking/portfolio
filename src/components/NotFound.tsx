import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <section
      className="border-border bg-card border p-6"
      aria-label="Page not found"
    >
      <p className="text-muted-foreground font-mono text-[11px] tracking-[0.04em] uppercase">
        404 · Not found
      </p>
      <h2 className="mt-2 text-lg font-semibold tracking-[-0.02em]">
        Page not found
      </h2>
      <p className="text-muted-foreground mt-2">
        The page you requested does not exist.
      </p>
      <p className="mt-4">
        <Link to="/">Return home</Link>
      </p>
    </section>
  )
}
