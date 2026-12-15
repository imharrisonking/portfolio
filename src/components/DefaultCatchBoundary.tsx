import { ErrorComponent } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'

export function DefaultCatchBoundary({ error }: ErrorComponentProps) {
  return (
    <section className="space-y-3">
      <h1 className="font-heading text-lg uppercase">Something went wrong</h1>
      <ErrorComponent error={error} />
      <button
        type="button"
        className="text-accent text-sm underline"
        onClick={() => window.location.reload()}
      >
        Try again
      </button>
    </section>
  )
}
