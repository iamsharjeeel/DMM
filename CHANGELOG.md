# Changelog

## 2026-12-11

- Framed the `/book` welcome video with a navy-and-crimson layered border, soft elevation, and rounded corners; fixed “Email to order” to open a `mailto:` composer in a new tab without reloading `/book`
- Wired Pastor Mayes’s welcome video on `/book` (portrait HTML5 player + poster), set a single paperback price of $19.59, and made checkout a nullable Stripe slot with an email CTA when unset

## 2026-12-03

- Replaced the `/book` hero cover with the exact client print JPG and display it with `object-contain` at the original portrait ratio
- Added `/book` order page for *Transformation: A Memoir of Reconciliation & Restoration*, with hero cover, about, video placeholder, takeaways, and HighLevel checkout cards configured in `src/config/book.ts`

## 2026-10-29 (Preview repair and video embeds)

- Fixed a missing comma in the Listen archive copy that prevented Next.js builds.
- Embedded four provided YouTube videos (one portrait Short, three landscape videos), using verified YouTube attribution.
- Allowed YouTube privacy-enhanced iframe embeds in the content security policy.

## 2026-10-29

- Removed visible effective-date labels from privacy, terms, and SMS terms pages; removed copyright years from visible site footers
- Linked the verified client-provided YouTube channel on `/videos`; individual highlights await verifiable video links and engagement data

- Hid podcast publication dates, archive year span, and year filters without changing original RSS data or sorting
- Added a dedicated Videos page and navigation entry, pending approved video links
- Unified general, SMS/compliance, speaking and booking phone numbers to +1 447-226-0717

## 2026-09-10

- Scoped phones: general/SMS/compliance `+1 773-787-5028`; bookings/speaking `(602) 228-2393`
- Listen archive span now uses catalogue years (`2020—2022`); RSS checked and still ends in 2022
- Homepage speaking preview CTA spans the mobile container width
- Removed decorative 01–12 numbering from the homepage ministry role list and added a non-chronological intro
- Clarified Real Stories hierarchy: featured Ed, additional stories, and More Real Stories
- Prepared Mission and Vision to show optional Scripture only after Pastor Mayes supplies it
- Tightened homepage mobile CTA widths and story section spacing

## 2026-08-26

- Redesigned `/invite-pastor-mayes` as a premium editorial speaking landing with a simplified inquiry form and no SMS consent controls
- Added a noindex paid speaking landing page at `/invite-pastor-mayes` with a short HighLevel inquiry form, campaign attribution, and GTM conversion events
- Tightened homepage Stories previews: one paragraph for Ed, shorter Tim and Yolanda copy, compact stories as category/name/title/link only
- Locked canonical SEO to `https://donaldmayesministries.com`, added www/Vercel alias redirects, preview noindex, GTM `GTM-WQ272CGD`, and corrected sitemap/robots/schema/social graphics
- Published Privacy, Terms, and SMS Terms for A2P 10DLC, added optional marketing/non-marketing SMS consent on native forms, and displayed confirmed email and phone

## 2026-08-25

- Added a Real Stories homepage section and dedicated `/stories/[slug]` pages from source testimonies, using the approved DMM blue/red/cream system
- Routed native prayer and speaking forms through a same-origin API that validates, rate-limits, and forwards JSON to HighLevel with a server-derived `source` header
- Replaced the generated DMM-letter favicon with the official interlocking heart mark
- Replaced the forest, gold, and sage visual system with the client-approved DMM blue, restrained red, and warm neutral brand system
- Rebranded shared navigation, sections, forms, episode archive, player, metadata graphics, and responsive states
- Renamed the decorative `GoldRule` primitive to the brand-neutral `AccentRule`
- Updated brand architecture and design-system documentation for the DMM red and blue identity
- Promoted red to the primary light-surface CTA color while preserving blue structural and secondary treatments
- Replaced repeated pastor frames with one home portrait position and a curated sanctuary supporting image
- Removed header blur, full-section grain blending, and CSS smooth scrolling to reduce scroll repaint work
- Integrated the official transparent DMM mark and locked Pastor Mayes hero and portrait photography
- Refined homepage containers, image crops, section spacing, and CTA alignment across desktop, tablet, and mobile
- Added the direct-link `/booking` prayer-call calendar with minimal DMM chrome and responsive HighLevel embedding

## 2026-08-17

- Replaced the DM letters in the Wordmark box with the supplied white geometric mark
- Installed HighLevel external tracking site-wide and routed booking and prayer form submits into the CRM
- Added production security headers and form field length limits
- Switched the Cloud Agent install command to `npm ci`
- Added the Loving Everyone Always audio archive at `/episodes`, with RSS import, search, sort, filters, and a pinned native player
- Added a Listen item to primary navigation
- Limited the episode index to five rows per page with a list-flip pager, and moved the gold active rule off the archive number

## 2026-08-16

- Applied the locked Modern Heritage Ministry system: Deep Forest, Heritage Gold, Instrument Serif, and Manrope across every page
- Rebuilt layout, section composition, forms, motion, and OG/icons around design tokens and shared primitives
- Portaled the mobile menu overlay so it is not clipped by the sticky header
- Built Phase 1 Next.js site: Home, Speaking, Prayer Requests, Privacy, Terms, and 404
- Added centralized temporary brand tokens, content files, and site config
- Implemented accessible frontend-only booking and prayer forms with confirmation states
- Added metadata, sitemap, robots, JSON-LD, and generated Open Graph images
- Added Cursor Cloud environment config (`.cursor/environment.json`)
- Fixed Vercel production build: `metadataBase` now accepts hostname-only `NEXT_PUBLIC_SITE_URL` / `VERCEL_URL` values
