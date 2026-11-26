import { GOOGLE_RATING } from '@/lib/contact'

const PROOF = [
  '18+ years of bridal artistry',
  `${GOOGLE_RATING} on Google`,
  'Studio in Abbotsford, BC',
  'Hair, makeup & skin under one roof',
]

/** One-line proof ribbon: a band of gold thread under the hero. */
export default function StatsStrip() {
  return (
    <section className="proof-ribbon" aria-label="Highlights">
      <ul className="proof-ribbon-list">
        {PROOF.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
