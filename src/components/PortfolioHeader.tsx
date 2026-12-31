import { Link } from '@tanstack/react-router'
import { NAV_LINKS } from '../data'
import { RasterWordmark } from './RasterWordmark'

export function PortfolioHeader() {
  return (
    <header className="portfolio-row portfolio-mast">
      <h1 className="portfolio-name">
        <Link to="/" className="portfolio-name-link">
          <RasterWordmark />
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
