"use client"

import { useEffect } from 'react'

/**
 * One authored moment: the gold thread weaves in across each border as it
 * scrolls into view. Everything is visible by default; reduced-motion skips all of it.
 */
export default function SiteAnimations() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let revert: (() => void) | undefined

    const load = async () => {
      const { default: gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      const ctx = gsap.context(() => {
        const lineInners = document.querySelectorAll<HTMLElement>('.line-inner')
        const heroSub    = document.querySelector<HTMLElement>('.hero-sub')
        const heroCtas   = document.querySelector<HTMLElement>('.hero-ctas')
        const heroMedia  = document.querySelector<HTMLElement>('.hero-media-image')

        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        if (heroMedia) tl.from(heroMedia, { scale: 1.08, duration: 1.6 }, 0)
        lineInners.forEach((line, i) => {
          tl.from(line, { opacity: 0, y: 24, duration: 0.9 }, 0.15 + i * 0.12)
        })
        if (heroSub)  tl.from(heroSub,  { opacity: 0, y: 16, duration: 0.8 }, 0.5)
        if (heroCtas) tl.from(heroCtas, { opacity: 0, y: 16, duration: 0.8 }, 0.65)

        document.querySelectorAll<HTMLElement>('.zari-band').forEach(el => {
          gsap.from(el, {
            clipPath: 'inset(0 100% 0 0)',
            duration: 1.4,
            ease: 'expo.out',
            immediateRender: false,
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          })
        })

        document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => {
          gsap.from(el, {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: 'expo.out',
            immediateRender: false,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })

        document.querySelectorAll<HTMLElement>('[data-stagger]').forEach(container => {
          gsap.from(Array.from(container.children), {
            opacity: 0,
            y: 20,
            duration: 0.8,
            stagger: 0.1,
            ease: 'expo.out',
            immediateRender: false,
            scrollTrigger: { trigger: container, start: 'top 90%', once: true },
          })
        })
      })

      revert = () => ctx.revert()
    }

    load()
    return () => revert?.()
  }, [])

  return null
}
