type ZariBandProps = {
  /** gold: on espresso. deep: on cream. ink: on gold. */
  tone?: 'gold' | 'deep' | 'ink'
  className?: string
}

/** Woven gold-thread border. Decorative; the weave-in animation hooks `.zari-band`. */
export default function ZariBand({ tone = 'gold', className }: ZariBandProps) {
  const toneClass = tone === 'gold' ? '' : ` zari-band--${tone}`
  return <div className={`zari-band${toneClass}${className ? ` ${className}` : ''}`} aria-hidden="true" />
}
