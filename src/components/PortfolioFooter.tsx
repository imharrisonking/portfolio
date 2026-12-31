import { COPYRIGHT, FOOTER_LINKS, PREVIOUSLY_ITEMS } from '../data'
import { ThemeSwitch } from './ThemeSwitch'
import { TintedLink } from './TintedLink'

type PortfolioFooterProps = {
  runnerPaused: boolean
  onToggleRunner: () => void
}

export function PortfolioFooter({
  runnerPaused,
  onToggleRunner,
}: PortfolioFooterProps) {
  return (
    <>
      <footer className="portfolio-row portfolio-lists">
        <div>
          <h3>Previously</h3>
          <ul>
            {PREVIOUSLY_ITEMS.map((item) => (
              <li key={item.label}>
                {item.prefix}
                <TintedLink href={item.href} tint={item.tint}>
                  {item.label}
                </TintedLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Links</h3>
          <ul>
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>More</h3>
          <ThemeSwitch />
          <p className="portfolio-copy">{COPYRIGHT}</p>
        </div>
      </footer>

      <div className="runner-ctrl">
        <button type="button" className="pause-btn" onClick={onToggleRunner}>
          {runnerPaused ? 'Play runner' : 'Pause runner'}
        </button>
      </div>
    </>
  )
}
