---
name: Raindrops Beauty Salon
description: One woven length of espresso silk and cream panels, bordered in flat gold zari thread, ending in a gold pallu where Call and WhatsApp live.
colors:
  espresso: "#1A120B"
  espresso-deep: "#130C07"
  silk: "#231810"
  cream: "#E2D4C2"
  cream-lift: "#EEE5D6"
  sand: "#D5C4AE"
  sand-deep: "#CBB99F"
  gold: "#C5A059"
  gold-bright: "#D4AF37"
  gold-deep: "#8B6F38"
  gold-ink: "#5C4218"
  ink-2: "#3D2E24"
  ink-3: "#54442F"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.04em"
  button:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.02em"
rounded:
  thread: "2px"
  circle: "50%"
  arch: "999px 999px 0 0"
spacing:
  thread: "14px"
  xs: "6px"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2.5rem"
  gutter: "52px"
  gutter-tablet: "28px"
  gutter-phone: "20px"
  section-max: "1140px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.espresso}"
    typography: "{typography.button}"
    rounded: "{rounded.thread}"
    padding: "0.9rem 1.9rem"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.gold-bright}"
    textColor: "{colors.espresso}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.thread}"
    padding: "0.9rem 1.9rem"
    height: "52px"
  button-pallu:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.gold}"
    typography: "{typography.button}"
    rounded: "{rounded.thread}"
    height: "72px"
  nav-book:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.gold}"
    rounded: "{rounded.thread}"
    padding: "0.55rem 1.4rem"
    height: "44px"
  nav-book-hover:
    backgroundColor: "{colors.gold-ink}"
    textColor: "{colors.cream}"
  card-package:
    backgroundColor: "{colors.cream-lift}"
    textColor: "{colors.espresso}"
    rounded: "0px"
    padding: "2.4rem 1.85rem 1.85rem"
  card-package-featured:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.cream}"
    rounded: "0px"
    padding: "2.4rem 1.85rem 1.85rem"
  proof-ribbon:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.espresso}"
    padding: "1.1rem 52px"
  review-card:
    backgroundColor: "{colors.silk}"
    textColor: "{colors.cream}"
    rounded: "{rounded.thread}"
    padding: "1.3rem"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.espresso}"
    rounded: "{rounded.thread}"
    padding: "0.6rem 1.3rem"
    height: "48px"
  filter-chip-active:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.gold}"
  field-select:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.thread}"
    padding: "0.6rem 2.5rem 0.6rem 0.95rem"
    height: "52px"
  faq-item-open:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.cream}"
    height: "64px"
---

# Design System: Raindrops Beauty Salon

## Overview

**Creative North Star: "Zari & Pallu"**

The site is one woven length of silk. An espresso ground carries a faint warp-thread texture, cream panels hold the reading, and flat gold thread is the only ornament. A stepped-diamond zari band closes every section, the way a border closes a sari panel, and the length ends in the pallu: the one full-gold field on the page, where Call and WhatsApp sit as the heaviest objects. The mood is warm, ceremonial and plain-spoken. It is a studio for brides, so it reads as cloth and gold, not as a spa or a template.

The build alternates two grounds, dark espresso (hero, bridal, hair rail, reviews, footer) and cream (nav, about, services, gallery, FAQ, SEO pages, with sand for contact), and never mixes them inside a section. Ornament is geometry made of thread: the diamond band, the vertical selvedge on wide screens, the jharokha arch around portraits, a dashed stitch inside the primary button. There are no gradients on surfaces, no glass, no shimmer. The only gradients are scrims that protect caption text on photos and edge fades on the hair rail.

Density is generous at section level (64 to 120px of vertical padding, 1140px measure) and tight inside tables of services and prices, where dotted leaders and tabular figures do the work.

**Key Characteristics:**
- Two grounds only: espresso silk and cream paper, switched by section, never blended.
- Gold is a thread, not a glow: borders, rules, diamonds, outlines; full gold fields are limited to the proof ribbon, primary buttons and the pallu.
- Arches frame people; hairline 1px gold rules frame everything else; corners are 2px or square.
- Gloock carries every heading; Hanken Grotesk carries everything else; there is no third face.
- One authored motion: border threads draw in on scroll. Everything is visible by default and reduced motion skips it.

## Colors

A brand-pinned palette of cream, three golds and espresso, extended by a few derived tints of those same hues. Nothing outside the hue family is used except third-party marks (WhatsApp, Google).

### Primary
- **Zari Gold** (#C5A059): the working gold. Primary button fill, proof ribbon, the thread band on espresso, borders on dark panels, the pallu field, gold text on espresso (links, labels).
- **Burnished Gold** (#D4AF37): hover and focus only. Button hover fill, focus outline, star ratings, active image borders. Never a resting fill.
- **Old Gold** (#8B6F38): the thread on cream. Zari band on light sections, 1px card and accordion borders, dotted price leaders, selvedge, scrollbar.

### Neutral
- **Espresso** (#1A120B): the dark ground, all body ink on cream, and text on gold fills.
- **Deep Espresso** (#130C07): the reviews band and footer, one step below the main ground.
- **Silk Brown** (#231810): raised dark surfaces (review cards, summary panel, image placeholders, hover fill on dark buttons).
- **Pallu Cream** (#E2D4C2): the light ground, nav, and text on dark (also softened to 82% and 64% alpha for secondary and tertiary text on espresso).
- **Lifted Cream** (#EEE5D6): cards, FAQ items, price categories and the contact panel sitting on cream or sand.
- **Sand** (#D5C4AE) and **Deep Sand** (#CBB99F): the contact section ground and the map backing.
- **Gold Ink** (#5C4218): the text-safe gold on cream: emphasised headline words, prices, links, labels, focus ring on light grounds.
- **Cocoa Ink** (#3D2E24) and **Muted Cocoa** (#54442F): secondary and tertiary text on cream.

### Named Rules
**The Thread Not Glow Rule.** Gold shows as thin lines, diamonds, outlines and small fills. A full gold field is reserved for the proof ribbon, primary actions and the pallu. Never a gold gradient, shimmer or glow.

**The Two-Golds-By-Ground Rule.** On espresso use Zari Gold (#C5A059); on cream use Old Gold (#8B6F38) for lines and Gold Ink (#5C4218) for any gold text. Burnished Gold appears only as a response to hover or focus.

**The Heaviest Object Rule.** On every page the Call and WhatsApp buttons are the heaviest objects. The pallu is the only full-bleed gold band; nothing else may compete with it.

## Typography

**Display Font:** Gloock (with Georgia, serif)
**Body Font:** Hanken Grotesk (with system-ui, sans-serif)

**Character:** Gloock is a high-contrast, softly bracketed serif with the weight of engraved gold lettering; it is used at one weight (400) and never faux-bolded. Hanken Grotesk is a calm, open grotesque that keeps prices, hours and phone numbers unambiguous on a phone in sunlight.

### Hierarchy
- **Display** (Gloock 400, clamp(3.1rem, 7.2vw, 6rem), 1.02, -0.015em): the home H1 only; `Abbotsford` is set in Zari Gold, the rest in cream. Pallu headline uses the same voice at clamp(2.6rem, 6.4vw, 5.4rem).
- **Headline** (Gloock 400, clamp(2.15rem, 4.8vw, 3.75rem), 1.08, -0.01em, max 18ch): section titles. One emphasised phrase per title is coloured Gold Ink on cream or Zari Gold on espresso; weight and style do not change.
- **Title** (Gloock 400, 1.5 to 2.1rem, 1.15): card names, service accordion names (clamp(1.45rem, 3vw, 2.1rem)), bridal card titles (1.7rem), price category titles, mobile menu links (1.5rem).
- **Body** (Hanken 400, 1.0625rem base, 1.65; long-form 1.08 to 1.12rem at 1.75): paragraphs held to 34 to 46rem, long-form SEO text to 68ch.
- **Label** (Hanken 700, 0.85 to 0.88rem, 0.04em tracking, sentence case): package section labels and contact info labels, in Gold Ink on cream or Zari Gold on espresso. Labels sit inside content as functional field names; they are not stand-alone section kickers.
- **Button** (Hanken 600, 1rem, 0.02em): all buttons; 0.95rem in nav and package CTAs.

### Named Rules
**The One Serif Rule.** Gloock is for headings, card names and the ordinal numerals in package cards; Hanken for all running text, labels and controls. Do not add a third face or a script.

**The No Uppercase Rule.** Tracking is reserved for small labels and button text; the build sets no text in uppercase. Hierarchy comes from size, face and colour.

## Layout

A single centred column of 1140px (`section-inner`) inside full-bleed grounds. Side gutters are 52px, 28px under 960px and 20px under 600px. Sections breathe with `clamp(64px, 9vw, 120px)` vertical padding; each opens with a 14px zari band separated from its title by `clamp(36px, 5vw, 56px)`.

The hero is a two-column grid (1.15fr text, 0.85fr arched photo) with a `clamp(2rem, 6vw, 5rem)` gap that collapses to one column at 960px, photo below the text. About is 1.1fr / 0.9fr; contact is 1.05fr / 1fr with a sticky map column. Bridal looks are a 3-up grid with the middle card dropped 2.75rem (a slight stagger) on desktop and a snap-scroll swipe rail under 960px. Cards use `repeat(auto-fit, minmax(250 to 300px, 1fr))` grids with 1.5rem gaps.

Breakpoints: 1280px (selvedge appears), 1080px (nav gaps, footer to two columns), 960px (burger nav, single-column grids, sticky Call / WhatsApp bottom bar), 600px (phone sizing, full-width buttons, price categories collapse into accordions). Tap targets are 44px minimum, buttons 48 to 72px.

## Elevation & Depth

Depth is conveyed by ground change, 1px gold borders and layered cream (Cream, then Lifted Cream, then Sand), not by shadow. Surfaces are flat at rest. Soft, negative-spread shadows exist only under actions and fixed bars: the primary button (`0 8px 18px -8px rgba(0,0,0,0.55)`, lifting to `0 12px 22px -8px` on hover with a 2px rise), the pallu button (`0 14px 24px -12px rgba(26,18,11,0.7)`), the open mobile menu (`0 24px 40px -20px rgba(26,18,11,0.45)`) and the sticky mobile book bar (`0 -14px 28px -16px rgba(0,0,0,0.6)`).

### Named Rules
**The Flat-At-Rest Rule.** Cards, panels and images carry no shadow. Lift is a response (hover, fixed bar), never decoration.

**The No Offset Shadow Rule.** No hard offset or drop shadows anywhere; shadows are always blurred with negative spread.

## Shapes

Square-cornered cloth. Controls and chips use a 2px corner (`2px`); cards, accordion items, price categories and the contact panel are fully square with a 1px Old Gold border. Circles (`50%`) are reserved for small round markers: accordion toggles (40px), step numbers (22px), review avatars and the footer logo.

The signature silhouette is the arch (`border-radius: 999px 999px 0 0`): a 1px gold border, 8 to 10px padding, and a second 1px outline offset 9px outward (a double gold line), wrapping the hero bride, the About portrait and the bridal look photos. Diamonds (rotated 8 to 9px squares) are the bullet and separator: proof-ribbon dividers and About detail markers. Hair transformation stills are the one place photos sit in a plain 2px-cornered frame.

The zari band is a mask of 24 x 14px tiles, a centred stepped diamond between two 1px rules with half-diamond ends, tinted by tone: Zari Gold on espresso, Old Gold on cream, Espresso on gold. The same tile, rotated, forms the 14px vertical selvedge (Old Gold at 70% opacity, fixed to both edges at 1280px and wider). It also caps every package, price and hub card.

## Components

### Buttons
Flat gold, stitched, no shimmer.
- **Shape:** 2px corners, minimum height 52px (58px in the hero, 72px in the pallu), `0.9rem 1.9rem` padding, Hanken 600.
- **Primary:** Zari Gold fill, Espresso text, with a 1px dashed espresso hairline (50% alpha) inset 4px as the stitch.
- **Hover / Focus:** fill moves to Burnished Gold, 2px rise, shadow deepens (0.25s). Focus is a 2px Burnished Gold outline offset 3px; on cream it flips to Gold Ink.
- **Ghost (WhatsApp, secondary):** transparent with an inset 1.5px gold ring; cream text on espresso, espresso text with Old Gold ring on cream; hover fills with 14 to 16% gold.
- **Pallu pair:** Call is an espresso button with gold text and gold stitch; WhatsApp is the ghost with a 2px espresso ring; both 72px tall and full width of the pallu column.
- **Nav book:** small espresso button, gold text, hover to Gold Ink fill with cream text.

### Navigation
A sticky cream bar (72px, 64px on phones) with a 1px Old Gold underline and a 14px Old Gold zari band hanging below it on an opaque cream backing. Wordmark logo at left, four links (Hanken 500, 0.95rem) with a 2px Old Gold underline that appears on hover, and the espresso book button. Under 960px the links collapse to a 48px bordered burger that opens a cream drawer of Gloock links separated by `rule` lines, with a full-width book button. A fixed espresso bottom bar with two 52px buttons (Call, WhatsApp) tucks away when the page's own action buttons are visible.

### Package and price cards
Lifted Cream, 1px Old Gold border, square corners, 14px zari band as a top cap. The featured package inverts to Espresso with a Zari Gold border and cap, cream text and a gold tag. Content: Gloock name, gold ordinal numeral, gold-filled badges (2px), numbered steps in 22px circles. Price lists use dotted Old Gold leaders and bold Gold Ink tabular prices; on phones each category collapses to an accordion with a 40px circular chevron.

### Accordions (services, FAQ)
Services: full-width rows divided by 1px Old Gold lines, Gloock names; opening one dims the others to 62% and turns the open name Gold Ink, with the 40px toggle rotating and filling gold. FAQ: stacked Lifted Cream bars with 1px borders; the open question inverts to Espresso with a gold chevron.

### Chips and filters
Gallery filters: 48px, 2px corners, 1px Old Gold border, transparent; active is Espresso fill with gold text. Related-link chips on SEO pages use the same border and invert to espresso on hover.

### Inputs / Fields
The contact topic select is 52px, 2px corners, 1px Old Gold border, Cream fill with a Gold Ink chevron, Cocoa-tinted hover. Focus uses the global Gold Ink outline on cream.

### Reviews and rails
Review cards sit on Silk Brown with a faint gold hairline (28% alpha); the summary panel takes a full Zari Gold border. Carousel arrows (reviews, hair rail, lightbox) are 44 to 48px espresso squares with a gold border and a CSS-drawn chevron, filling gold on hover. The hair rail is a drag-scroll snap track of 3:4 stills with a bottom scrim and Gloock captions; its lightbox is a near-opaque espresso overlay (95%).

### Pallu (signature component)
The closing booking band: a full-bleed Zari Gold field headed by two stacked espresso zari bands, a Gloock headline up to 5.4rem with the emphasised words underlined in espresso, a short promise, and the Call / WhatsApp pair at 72px. It is the heaviest object on the page and sits directly above the Deep Espresso footer.

### Zari band (signature component)
A decorative 14px full-width divider (`aria-hidden`) in three tones (gold on espresso, deep on cream, ink on gold). It draws in left to right over 1.4s as it scrolls into view and is already woven when reduced motion is requested.

### Motion
Easing is `cubic-bezier(0.22, 1, 0.36, 1)` in CSS and `expo.out` in GSAP. UI state changes take 0.2 to 0.35s; accordions open with a 0.4 to 0.5s max-height ease; image hover zooms to 1.04 to 1.05 over 0.5 to 0.7s on hover-capable pointers only. Reveals are a 20px rise and fade over 0.8s, fired once. Under `prefers-reduced-motion` all transitions and animations collapse to 0.01ms and the GSAP layer does not run.

## Do's and Don'ts

### Do:
- **Do** start each section with a 14px zari band: Zari Gold on espresso, Old Gold on cream, Espresso on the gold pallu.
- **Do** switch whole sections between Espresso (#1A120B) and Cream (#E2D4C2) grounds; keep each section on one ground.
- **Do** put people in arches: 1px gold border, 8 to 10px padding, plus a 1px outline offset 9px outward.
- **Do** use Gold Ink (#5C4218) for any gold-coloured text on cream; reserve Zari Gold (#C5A059) text for espresso grounds.
- **Do** give Call and WhatsApp the largest, most solid buttons on every page, and repeat them in the pallu and the mobile bottom bar.
- **Do** use Gloock for every heading and Hanken Grotesk for everything else; show prices in Hanken 700 with tabular figures.
- **Do** keep corners at 2px or square, borders at 1px, and tap targets at 44px or more.
- **Do** keep content visible by default and make motion additive; skip it entirely under `prefers-reduced-motion`.

### Don't:
- **Don't** add gold gradients, shimmer, glow or glassy buttons; gold is flat thread and flat fill.
- **Don't** use full-bleed gold anywhere except the proof ribbon and the pallu; the pallu must remain the heaviest band.
- **Don't** use hard offset shadows, drop shadows on cards, or rounded-pill buttons; depth comes from ground change and 1px borders.
- **Don't** add stand-alone small-caps kickers or uppercase labels above headings; the system sets none.
- **Don't** introduce a script face, a third typeface, or a system display face for headings.
- **Don't** use icon glyphs or icon fonts as decoration; ornament is thread, diamonds and arches, and functional icons are inline SVG.
- **Don't** introduce colours outside the cream, gold and espresso family; third-party marks (WhatsApp, Google) are the only exceptions.
