# Eshab Sachan, Resume Website

A multi-page personal resume website for Eshab Sachan, Frontend Developer from Kanpur, India. Built with plain HTML, CSS and JavaScript: no build step, no external assets, no external fonts. It works offline and can be hosted on GitHub Pages as-is.

## Pages

- `index.html`: hero, highlights, and a guide to the rest of the site
- `experience.html`: roles at DYLIT, Teleperformance and WNS Global Services, plus education
- `projects.html`: side projects, from Codeflix to Katha Sagara
- `skills.html`: frontend toolkit, languages, workflow, and support strengths
- `contact.html`: email, GitHub, and location

Shared across every page:

- `styles.css`: design system, animations, dark mode, responsive layout, print stylesheet
- `script.js`: theme toggle with localStorage, scroll-reveal animations, active navigation

## Open it locally

Open `index.html` in any browser. That is all. For a local server instead:

```bash
python3 -m http.server 8000
```

Then visit localhost port 8000 in your browser.

## Features

- Warm off-white and deep teal design, serif display headings with a clean sans body, system font stacks only
- Animated hero entrance and subtle CSS-only drifting background
- Page transition fade and slide between pages, counter animation on numeric highlights
- FAQ on the contact page and an honest availability badge in the hero
- Learning milestones timeline on the experience page and a copy-email button on the contact page
- Live demo link for Night Bazaar Auto Drift on the projects page
- Scroll-reveal animations via IntersectionObserver, with staggered cards
- Hover micro-interactions on cards, chips, tags and buttons
- Dark mode toggle, remembered in localStorage, respecting the system preference first
- Sticky navigation with active-page state
- Print stylesheet: prints as a clean resume without navigation or decoration
- Accessible: skip link, focus states, aria labels, `prefers-reduced-motion` respected
- Fully responsive, down to small phones

## This repo improves daily

This site is a living resume. It gets a small set of meaningful improvements every day: new animations, new sections, polish, accessibility fixes and content updates, each as its own commit. The backlog lives in [ROADMAP.md](ROADMAP.md), sized so a daily routine can pick 5 to 10 items at a time.

Contact: eshabsa@gmail.com, github.com/Eshab01
