# Portfolio identity update — compact AntiVibe explanation

## Overview
The portfolio keeps its existing layout, Genshin font, theme preference, and project search. This update changes the browser title, greeting, repository name, and URL prefix. The requested character images were cancelled and are not included.

## Key components
- `index.html` — sets the browser title to My Developer Portfolio; its existing script restores the saved theme.
- `src/components/Hero.jsx` — displays hello, my name is vince! without changing the introduction details.
- `vite.config.js` — uses /vxnceportfolio/ as the public base path.
- `src/data.js` — updates activity source-code URLs to the renamed repository; live demo paths still derive from BASE_URL.
- `tests/portfolio.spec.js` — checks the exact title and greeting alongside the existing interactions and responsive layouts.

## Concepts: what and why
- **Browser title versus heading:** title is tab metadata; h1 is visible page content. They are changed separately so the tab has the requested portfolio name while the page keeps a casual introduction.
- **Base path:** GitHub Pages serves the project under its repository name. Updating Vite’s base changes generated font and script URLs. Components already use import.meta.env.BASE_URL for screenshots and activity links, avoiding repeated hardcoded paths.
- **Repository links:** source links point to files on GitHub and must use the new repository name. Renaming the remote alone would not update the URLs in the page’s data.
- **Tests as evidence:** checking the actual browser title, font loading, image loading, and mobile overflow catches failures that a successful JavaScript build would miss.
- React hooks remain unchanged for theme persistence, project search, and mobile navigation; they are not re-explained under the skill’s known-concepts setting.

Other supporting files update the test URL, screenshot-capture URL, and package metadata. The README remains a code explanation rather than setup instructions.
