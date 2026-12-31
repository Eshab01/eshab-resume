# Eshab Sachan, Resume Website

A multi-page personal resume website for Eshab Sachan, Frontend Developer at DYLIT, based in Kanpur, India. Built with plain HTML, CSS and JavaScript: no build step, no external assets, no external fonts. It works offline and can be hosted on GitHub Pages as-is.

## About

I build interfaces people actually enjoy using, with a soft spot for clean design, dark mode done right, and small details most people scroll past.

BCA graduate from Chandigarh University (2026). Before frontend, I worked in customer and product support, which taught me how real users struggle with software. That still shapes how I build: usability first, always from the viewer's side of the screen.

I work with React, TypeScript, Next.js, Tailwind CSS, Vite, Figma, SQL, Python and C++. Recent builds include Night Bazaar Auto Drift, Katha Sagara and Codeflix. Currently I ship UI for a live content platform, learn Kotlin, explore local AI models for privacy-first software, and build games on the side.

Main portfolio: https://eshabsden.vercel.app

## Pages

- `index.html`: hero, highlights, and a guide to the rest of the site
- `experience.html`: roles at DYLIT, Teleperformance and WNS Global Services, plus education
- `projects.html`: side projects, from Codeflix to Katha Sagara
- `skills.html`: frontend toolkit, languages, workflow, and support strengths
- `contact.html`: main portfolio, email, GitHub, and location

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

## About this site

This is a text-first living resume. The main portfolio is [eshabsden](https://eshabsden.vercel.app); this site stays as the detailed resume companion and gets occasional content and polish updates. The backlog lives in [ROADMAP.md](ROADMAP.md).

Contact: eshabsa@gmail.com, github.com/Eshab01
