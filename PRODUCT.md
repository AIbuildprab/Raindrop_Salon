# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Local clients in Abbotsford and the Fraser Valley (Surrey, Langley, Chilliwack, Mission) deciding where to get bridal, party, makeup, hair, laser or skin services. Many arrive on a phone, often with a wedding date in mind, and want to reach the studio quickly. Primary job: decide whether Jass is the right artist and call or WhatsApp to book.

## Product Purpose
Marketing and booking-enquiry website for Raindrop Beauty Salon, a studio led by Jass, a certified esthetician and hair and makeup artist with 18+ years of bridal experience. Success is a visitor who calls or messages on WhatsApp. There is no online booking engine; every booking starts with a phone call or a prefilled WhatsApp message.

## Positioning
A personal, one-artist studio with long bridal experience across South Asian, Western and fusion looks, offering full glam (hair, makeup, skin, laser) in one place. A large chain cannot truthfully copy "Meet Jass" and her 18 years.

## Operating Context
Studio at 3526 Thurston Place, Abbotsford BC V2T 6Y1 (legal name "Raindrops beauty salon ltd"). Hours Mon-Fri 10am-7pm, Sat 9am-6pm, Sun by appointment. Phone +1 (778) 710-2097; WhatsApp same number. Instagram @raindrops_beauty_salon. Static Next.js site deployed on Vercel at raindropsbeautysalonltd.com.

## Capabilities and Constraints
- Static export (`output: 'export'`); no backend, forms or API. Contact flows are `tel:` and `wa.me` links built in `src/lib/contact.ts` (including `whatsappTopicUrl`).
- Routes: home, `/services` plus 3 detail pages, `/areas` plus 5 detail pages, `/dashboard` (redirect to `/`).
- JSON-LD (`src/lib/schema.ts`), sitemap and robots must keep working.
- Home anchors `#about #gallery #reviews #faq #contact` are used by navigation.
- Booking, dashboard and backend behaviour must not change in a redesign.
- Undecided: public spelling of the name ("Raindrop" vs "Raindrops"); whether a vector logo exists.

## Brand Commitments
- Name, logo and wordmark stay (`public/images/raindrop-logo.png`, `public/images/nav-wordmark.png`, `public/favicon.svg`).
- Current brand colours stay (user-confirmed): cream `#E2D4C2` family, gold `#C5A059` / `#D4AF37` / `#8B6F38`, espresso `#1A120B`.
- Voice: warm, personal, first-person about Jass; fluent in South Asian wedding vocabulary (Mehndi, Jaggo, Sangeet).

## Evidence on Hand
- 5.0 Google rating from 7 reviews (real, in site data).
- About 25 real Instagram photos in `public/images/`, gallery posters and stills, Vimeo gallery clips, a reception video (`public/videos/reception.mp4`).
- Real price list (15 categories) and 8 service packages in `src/data/`.
- Absent: online booking, more than 7 reviews, more than 2 hair transformations. Do not invent testimonials, prices or claims.

## Product Principles
1. The booking action (call or WhatsApp) is always one tap away.
2. Jass's real work and real face carry the trust; no stock imagery.
3. Bridal comes first, then the rest of the full-glam menu.
4. Clarity over ornament: prices, hours and area coverage are easy to find.
5. Fast and legible on a mid-range phone.

## Accessibility & Inclusion
Target WCAG AA: body text at least 4.5:1, visible focus states, reduced-motion respected, captions or text alternatives for video. Content serves English-speaking and South Asian clients; keep wedding terms spelled as the studio uses them.
