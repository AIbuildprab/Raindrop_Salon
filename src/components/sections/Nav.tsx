"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const NAV_ITEMS = [
  { label: 'Bridal', href: '/#bridal' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'About', href: '/#about' },
] as const

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const close = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('click', close, { once: true })
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const handleLinkClick = () => setOpen(false)

  return (
    <nav id="main-nav" className={open ? 'is-menu-open' : ''} aria-label="Main navigation">
      <Link href="/" className="nav-wordmark" aria-label="Raindrops Beauty Salon — home">
        <Image
          src="/images/nav-wordmark.png"
          alt="Raindrops Beauty Salon"
          width={870}
          height={256}
          priority
          className="nav-wordmark-img"
        />
      </Link>

      <ul className="nav-links">
        {NAV_ITEMS.map(item => (
          <li key={item.href}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>

      <Link href="/#contact" className="nav-book-cta">Book Now</Link>

      <button
        className={`nav-burger${open ? ' is-open' : ''}`}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="nav-mobile-menu"
        onClick={e => { e.stopPropagation(); setOpen(v => !v) }}
      >
        <span /><span /><span />
      </button>

      <div
        id="nav-mobile-menu"
        className={`nav-mobile-menu${open ? ' is-open' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        <ul>
          {NAV_ITEMS.map(item => (
            <li key={item.href}>
              <Link href={item.href} onClick={handleLinkClick} tabIndex={open ? 0 : -1}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/areas" onClick={handleLinkClick} tabIndex={open ? 0 : -1}>Areas we serve</Link>
          </li>
        </ul>
        <Link href="/#contact" className="btn-gold nav-mobile-cta" onClick={handleLinkClick} tabIndex={open ? 0 : -1}>
          Book Now
        </Link>
      </div>
    </nav>
  )
}
