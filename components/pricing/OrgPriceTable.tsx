import { ORG_TIERS } from '@/lib/content/organisations'
import styles from './OrgPriceTable.module.css'

/**
 * The workplace programme's price tiers as a table. The column headings differ between the live pages
 * (CONTENT.md §3.3, §3.8), so each page passes its own; with `annualHeading` the table also shows the published
 * discount and annual figure of each tier.
 */
export function OrgPriceTable({
  caption,
  sizeHeading,
  priceHeading,
  annualHeading,
}: {
  caption?: string
  sizeHeading: string
  priceHeading: string
  annualHeading?: string
}) {
  return (
    <table className={[styles.table, annualHeading && styles.detailed].filter(Boolean).join(' ')}>
      {caption && <caption className={styles.caption}>{caption}</caption>}
      <thead>
        <tr>
          <th scope="col">{sizeHeading}</th>
          <th scope="col">{priceHeading}</th>
          {annualHeading && <th scope="col">{annualHeading}</th>}
        </tr>
      </thead>
      <tbody>
        {ORG_TIERS.map(tier => (
          <tr key={tier.size}>
            <th scope="row" className={styles.size}>
              {tier.size}
            </th>
            {/* data-label: on phones the head row is hidden and each cell carries its own column heading. */}
            <td className={styles.price} data-label={priceHeading}>
              <span className={styles.value}>
                <span className={styles.figure}>₹{tier.price.toLocaleString('en-IN')}</span>
                {annualHeading && tier.discount && <span className={styles.discount}>{tier.discount}</span>}
              </span>
            </td>
            {annualHeading && (
              <td className={styles.annual} data-label={annualHeading}>
                {tier.annual}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
