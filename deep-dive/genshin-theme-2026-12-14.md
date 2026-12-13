# Genshin-themed portfolio — compact AntiVibe explanation

## Overview
This change gives the existing school portfolio a simple Genshin-inspired appearance. It changes presentation rather than adding new application features. The original project screenshots, contact links, search, mobile menu, and persistent theme remain in place.

## Key components
- `src/styles.css` — defines the font, dark/light color variables, spacing, responsive project layout, and small gold UI details.
- `src/components/Hero.jsx` — adds one decorative four-point SVG star while preserving the introduction and project link.
- `index.html` — sets the initial theme color and restores the stored theme before React renders.
- `public/fonts/source.json` — records the source and subset modification for the bundled font; the supplied license is stored beside it.
- `tests/portfolio.spec.js` — checks content, default dark mode, persistence, search, mobile navigation, images, and responsive overflow.

## Concepts: what and why
- **Local web font:** @font-face loads HYWenHei Extended from a bundled WOFF2 file. Only Latin characters and punctuation are included, reducing the original 7.5 MB font to about 17 KB. font-display: swap keeps text visible while it loads. This provides the requested game lettering without a runtime third-party font request.
- **Theme variables:** the same components use a shared set of color variables. Dark overrides supply navy backgrounds, cream text, and gold accents; the light palette uses parchment colors. Two separate component trees would duplicate the content.
- **Decorative SVG:** the four-point star is a small geometric path. aria-hidden keeps it out of the reading order because it adds no information. A particle system or game scene would add complexity without helping the portfolio.
- **Responsive layout:** CSS Grid pairs screenshots and descriptions on desktop, then uses one column below 700px. The screenshots stay actual captures rather than themed recreations.
- React hooks remain in use for search, menu state, and theme persistence; they are unchanged and are not re-explained under the skill’s known-concepts setting.

Other files retain their existing responsibilities: data.js stores content, Projects maps search results, About maps skills, and Contact maps the supplied links.
