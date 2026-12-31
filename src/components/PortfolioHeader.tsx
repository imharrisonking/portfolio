import { Link } from '@tanstack/react-router'
import { NAV_LINKS } from '../data'
import { RasterWordmark } from './RasterWordmark'

type PortfolioHeaderProps = {
  runnerPaused: boolean
}

export function PortfolioHeader({ runnerPaused }: PortfolioHeaderProps) {
  return (
    <header className="portfolio-row portfolio-mast">
      <h1 className="portfolio-name">
        <Link to="/" className="portfolio-name-link">
          <RasterWordmark paused={runnerPaused} />
        </Link>
      </h1>
      <nav aria-label="Primary">
        <ul className="portfolio-nav">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                {...(item.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
