import Image from 'next/image'
import Link from 'next/link'
import ZariBand from '@/components/ui/ZariBand'
import { AREAS } from '@/data/areas'
import { SERVICES } from '@/data/services'
import {
  ADDRESS_FULL,
  BUSINESS_NAME,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
} from '@/lib/contact'
import InstagramIcon from '@/components/ui/InstagramIcon'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

export default function Footer() {
  return (
    <>
      {/* The pallu: the ornate end of the length, where booking lives */}
      <section className="pallu" aria-labelledby="pallu-heading">
        <div className="pallu-rules" aria-hidden="true">
          <ZariBand tone="ink" />
          <ZariBand tone="ink" />
        </div>
        <div className="pallu-inner">
          <div className="pallu-copy">
            <h2 id="pallu-heading" className="pallu-headline">
              Book Your <em>Perfect Look</em> Today
            </h2>
            <p className="pallu-sub">
              Personal, polished glam for every celebration that matters.
            </p>
          </div>
          <div className="pallu-actions">
            <a href={PHONE_TEL} className="btn-gold" aria-label={`Call — ${PHONE_DISPLAY}`}>
              <span className="btn-label-full">Call — {PHONE_DISPLAY}</span>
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
      </section>

      <footer>
        <div className="footer-inner">
          <Link href="/" className="footer-logo" aria-label="Back to home">
            <Image
              src="/images/raindrop-logo.png"
              alt={BUSINESS_NAME}
              width={120}
              height={120}
              className="footer-logo-img"
            />
          </Link>

          <div className="footer-link-cols">
            <nav className="footer-link-col" aria-label="Our main services">
              <h3 className="footer-link-heading">Our main services</h3>
              <ul>
                {SERVICES.map(service => (
                  <li key={service.slug}>
                    <Link href={service.href}>{service.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="footer-link-col" aria-label="Areas we serve">
              <h3 className="footer-link-heading">Areas we serve</h3>
              <ul>
                {AREAS.map(area => (
                  <li key={area.slug}>
                    <Link href={area.href}>{area.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <address className="footer-nap">
            <span className="footer-nap-name">{BUSINESS_NAME}</span>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-ig"
            >
              {ADDRESS_FULL}
            </a>
            <a href={PHONE_TEL} className="footer-ig">
              {PHONE_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-ig"
            >
              <InstagramIcon size={16} gradientId="ig-grad-footer" />
              {INSTAGRAM_HANDLE}
            </a>
          </address>

          <p className="footer-copy">
            &copy; 2026 {BUSINESS_NAME}
          </p>
        </div>
      </footer>
    </>
  )
}
