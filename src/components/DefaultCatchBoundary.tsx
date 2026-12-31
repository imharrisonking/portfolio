import { ErrorComponent } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'

export function DefaultCatchBoundary({ error }: ErrorComponentProps) {
  return (
    <section
      className="border-border bg-card border p-6"
      aria-label="Application error"
    >
      <p className="text-destructive font-mono text-[11px] tracking-[0.04em] uppercase">
        Error
      </p>
      <h2 className="mt-2 text-lg font-semibold tracking-[-0.02em]">
        Something went wrong
      </h2>
      <div className="mt-3">
        <ErrorComponent error={error} />
      </div>
      <div className="mt-4">
        <button
          type="button"
          className="border-border bg-foreground text-background hover:bg-primary hover:border-primary hover:text-primary-foreground cursor-pointer border px-3 py-2 text-xs font-medium"
          onClick={() => window.location.reload()}
        >
          Try again
        </button>
      </div>
    </section>
  )
}
