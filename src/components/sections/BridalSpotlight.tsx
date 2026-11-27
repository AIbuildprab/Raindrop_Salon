import Image from 'next/image'
import ZariBand from '@/components/ui/ZariBand'
import { whatsappInquireUrl } from '@/lib/contact'

const LOOKS = [
  {
    title: 'South Asian Bridal',
    copy: 'Rich traditional glam with modern polish for Mehndi, Sangeet, and wedding day.',
    photo: '/images/looks/look-a.webp',
    alt: 'Bridal makeup with kundan jewelry and maang tikka, by Jass',
  },
  {
    title: 'Bridal Hair',
    copy: 'Updos, pearls and hair jewelry set to last from ceremony to reception.',
    photo: '/images/looks/look-b.webp',
    alt: 'Bridal updo with pearl pins and a gold necklace, styled by Jass',
  },
  {
    title: 'Dupatta & Jewelry Styling',
    copy: 'Hair, makeup, dupatta and jewelry set together so the whole look works.',
    photo: '/images/looks/look-c.webp',
    alt: 'Bridal look with dupatta and jewelry, styled by Jass',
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
