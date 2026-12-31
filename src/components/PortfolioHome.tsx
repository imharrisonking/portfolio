import { BRAND_TINTS, WORK_ITEMS } from '../data'
import { BayerWorkCard } from './BayerWorkCard'
import { TintedLink } from './TintedLink'

export function PortfolioHome() {
  return (
    <>
      <section className="portfolio-row portfolio-points" aria-label="About">
        <ul>
          <li>
            Senior Quant Dev building European power-market stack models at{' '}
            <TintedLink
              href="https://www.lowcarboncontracts.uk"
              tint={BRAND_TINTS.lccc}
            >
              LCCC
            </TintedLink>
            .
          </li>
          <li>
            Outside work, I founded{' '}
            <TintedLink
              href="https://propagate.so"
              tint={BRAND_TINTS.propagate}
            >
              Propagate
            </TintedLink>
            , developing ML tools and products like{' '}
            <TintedLink
              href="https://github.com/imharrisonking/canopy"
              tint={BRAND_TINTS.canopy}
            >
              Canopy
            </TintedLink>{' '}
            and{' '}
            <TintedLink href="https://structa.so" tint={BRAND_TINTS.structa}>
              Structa
            </TintedLink>
            .
          </li>
        </ul>
      </section>

      <section
        className="portfolio-row portfolio-work"
        aria-label="Selected work"
      >
        {WORK_ITEMS.map((item) => (
          <BayerWorkCard key={item.id} item={item} />
        ))}
      </section>
    </>
  )
}
