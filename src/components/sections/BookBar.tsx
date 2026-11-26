'use client'

import { useEffect, useState } from 'react'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { PHONE_TEL, WHATSAPP_URL } from '@/lib/contact'

/** Elements that already offer Call / WhatsApp; the bar tucks away while any is on screen. */
const OWN_ACTIONS = '.hero-ctas, .contact-actions, .pallu-actions, .seo-cta-row'

/** Sticky Call / WhatsApp bar. Shown on phones and tablets only (see globals.css). */
export default function BookBar() {
  const [tucked, setTucked] = useState(false)

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(OWN_ACTIONS))
    if (targets.length === 0) return

    const visible = new Set<Element>()
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      })
      setTucked(visible.size > 0)
    })
    targets.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`book-bar${tucked ? ' is-tucked' : ''}`} role="region" aria-label="Book an appointment">
      <a href={PHONE_TEL} className="btn-gold" tabIndex={tucked ? -1 : 0}>
        Call to Book
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-glass"
        tabIndex={tucked ? -1 : 0}
      >
        <WhatsAppIcon size={18} />
        WhatsApp
      </a>
    </div>
  )
}
