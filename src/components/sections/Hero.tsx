import Image from 'next/image'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '@/lib/contact'

const HERO_PHOTO = '/images/looks/hero-bride.webp'

export default function Hero() {
  return (
    <section id="hero" className="hero-brand">
      <div className="hero-grid">
        <div className="hero-content">
          <h1 className="hero-headline">
            <span className="line-mask">
              <span className="line-inner">Beauty Salon</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                <em>Abbotsford</em>
              </span>
            </span>
          </h1>

          <p className="hero-sub">
            Certified esthetician with 18+ years of bridal experience. Full glam hair &amp; makeup for
            weddings, Mehndi nights, and special occasions.
          </p>

          <div className="hero-ctas">
            <a href={PHONE_TEL} className="btn-gold" aria-label={`Call to Book — ${PHONE_DISPLAY}`}>
              <span className="btn-label-full">Call to Book — {PHONE_DISPLAY}</span>
              <span className="btn-label-short">Call to Book</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              <WhatsAppIcon size={20} />
              WhatsApp Jass
            </a>
          </div>
        </div>

        <figure className="hero-media">
          <div className="hero-arch">
            <div className="hero-arch-inner">
              <Image
                src={HERO_PHOTO}
                alt="Bride with traditional jewellery, hair and makeup by Jass"
                fill
                priority
                sizes="(max-width: 960px) 80vw, 440px"
                className="hero-media-image"
              />
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
