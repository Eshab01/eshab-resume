# Roadmap

A backlog of small, meaningful improvements for this resume site. Each item is sized as one commit. Updates are occasional now that eshabsden is the main portfolio.

Status: initial build done (five pages, shared CSS and JS, dark mode, print styles). First daily batch landed 2026-12-27: scroll progress, nav underline, back-to-top, favicon, social meta, Now section, 44px touch targets. Second batch 2026-12-28: hero letters, magnetic buttons, 404 page, scrollbar, typography, contact note, chip pop, focus rings. Third batch 2026-12-29: hero parallax, card tilt, timeline draw, daily tools strip, project lessons, footer sitemap, skip-link focus, print breaks. Fourth batch 2026-12-30: counter animation, page transitions, dot texture, FAQ, DYLIT role bullets, availability badge, contrast fixes, small-screen nav. Fifth batch 2026-12-31: milestones timeline, live game demo card, copy-email button, eyebrow rule animation, screen reader, decorative SVG and reduced-motion passes, FAQ focus ring, theme-color meta. One-time about refresh 2026-12-31: new about content across home, skills, contact and README, main portfolio linked.

## Animations

- [x] Hero name letters animate in one by one with a staggered rise
- [x] Magnetic hover effect on the primary call-to-action buttons
- [x] Scroll progress bar at the top of every page
- [x] Parallax drift on the hero background blobs following the mouse, gently
- [x] Animated underline sweep on navigation links
- [x] Card tilt effect on project cards following the cursor
- [x] Counter animation for highlight numbers when they scroll into view
- [x] Page transition fade and slide when moving between pages
- [x] Timeline line draws itself as the experience page scrolls
- [x] Skill chips pop in with a spring stagger on the skills page
- [x] Subtle grain or dot texture that fades in behind section headings
- [x] Back-to-top button that slides in after scrolling
- [x] Section eyebrow rule grows in as the section reveals
- [ ] Theme toggle icon crossfades with a gentle spin
- [ ] FAQ items expand smoothly instead of snapping open
- [ ] Scroll cue at the foot of the hero on tall screens

## Sections

- [x] "Now" section on the home page: what I am building this month
- [ ] Testimonials or kind-words section, only with real quotes and permission
- [ ] Featured project deep-dive page
- [x] Timeline of learning milestones, from BCA to DYLIT
- [x] "Tools I use daily" strip with small inline SVG marks
- [x] FAQ section answering common recruiter questions honestly
- [ ] Downloadable one-page PDF resume linked from the contact page
- [ ] Writing or notes section linking future posts
- [x] Availability badge in the hero, updated honestly over time

## Polish

- [x] Favicon as an inline SVG data URI with the letter E
- [x] Open Graph and Twitter meta tags for link previews
- [x] Custom 404 page in the same design language
- [x] Footer sitemap with all pages and a last-updated date
- [x] Print stylesheet pass: page breaks between major sections
- [x] Selection colour and scrollbar styling to match the palette
- [x] Consistent focus-visible rings on cards that are links
- [x] Typography pass: hyphenation and widow control on long paragraphs
- [x] Dark mode colour audit for contrast on every component
- [x] Mobile navigation refinement for very small screens
- [x] theme-color meta so browser chrome matches the palette
- [ ] Canonical URLs and a sitemap for search engines
- [ ] Person structured data (JSON-LD) on the home page
- [x] Copy-email button with copied feedback on the contact page

## Accessibility

- [x] Skip link verified on every page with keyboard-only testing
- [x] Colour contrast audit against WCAG AA, fixes committed per component
- [x] Screen reader pass: heading order and landmark labels on all pages
- [x] Reduced-motion audit: every new animation gets a reduced variant
- [x] Touch targets at least 44px on all interactive elements
- [x] Alt text and aria-hidden audit for decorative SVGs
- [x] Language attribute and meta description review per page
- [x] Keyboard focus order check on the contact cards

## Content

- [x] Expand DYLIT role with specific, honest responsibility bullets
- [x] Add one honest line per project on what it taught me
- [x] Projects section refresh as the work evolves
- [ ] Skills refresh as Kotlin moves from learning to working
- [ ] Education detail: relevant coursework, only what is true
- [x] Contact page: response-time expectation in plain words
- [x] Home intro rewrite once a year, or when the role changes
- [x] Add links to live project demos where they exist
