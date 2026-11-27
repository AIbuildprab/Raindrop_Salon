import Image from 'next/image'
import ZariBand from '@/components/ui/ZariBand'
import { whatsappInquireUrl } from '@/lib/contact'

const LOOKS = [
  {
    title: 'South Asian Bridal',
    copy: 'Rich traditional glam with modern polish for Mehndi, Sangeet, and wedding day.',
    photo: '/images/looks/look-a.webp',
    alt: 'Client with a maang tikka and traditional makeup, styled by Jass',
  },
  {
    title: 'Western Bridal',
    copy: 'Soft, timeless bridal looks that photograph beautifully from ceremony to reception.',
    photo: '/images/looks/look-b.webp',
    alt: 'Client with soft glam makeup and flowing hair, styled by Jass',
  },
  {
    title: 'Fusion Bridal',
    copy: 'The perfect blend of cultural tradition and contemporary elegance.',
    photo: '/images/looks/look-c.webp',
    alt: 'Client in a purple embroidered outfit with polished makeup, styled by Jass',
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

export default function BridalSpotlight() {
  return (
    <section id="bridal" className="section-dark bridal-spotlight">
      <div className="section-inner">
        <ZariBand />
        <h2 className="section-title" data-reveal>
          Bridal Makeup <em>Abbotsford</em>
        </h2>
        <p className="bridal-lead" data-reveal>
          South Asian, Western, and fusion bridal glam — tailored for your celebration.
        </p>

        <div className="bridal-cards bridal-cards--grid" data-stagger>
          {LOOKS.map(look => (
            <a
              key={look.title}
              href={whatsappInquireUrl(look.title, 'Bridal')}
              target="_blank"
              rel="noopener noreferrer"
              className="bridal-card"
            >
              <span className="bridal-card-photo">
                <span className="bridal-card-photo-inner">
                  <Image src={look.photo} alt={look.alt} fill sizes="(max-width: 960px) 80vw, 360px" />
                </span>
              </span>
              <h3 className="bridal-card-title">{look.title}</h3>
              <p className="bridal-card-copy">{look.copy}</p>
              <span className="bridal-card-link">
                Ask about this look on WhatsApp
                <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
