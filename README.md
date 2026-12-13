# Vince Andrew Lacuesta — Developer Portfolio

A responsive single-page portfolio built for the WEBPROG midterm with React, Vite, and Tailwind CSS.

- Live: https://vince121704.github.io/developer-portfolio/
- Repository: https://github.com/vince121704/developer-portfolio

## Run locally

Use Node.js 22. Install pnpm 11.25.0 with `npm install -g pnpm@11.25.0`, then:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite, including `/developer-portfolio/`.

```sh
pnpm build
pnpm preview
```

## Implementation

`src/main.jsx` mounts the app. `src/App.jsx` composes the page and owns the theme. Navbar, Hero, Projects, About, Contact, and Footer live in `src/components/`. Projects, skills, and navigation entries use object arrays, `.map()`, stable keys, and destructured props.

`App.jsx` uses `useState` and `useEffect` to update the theme and persist it in localStorage. The small initializer in `index.html` restores the saved preference before React renders, falling back to the system preference. Storage failures are handled so theme switching still works.

`Projects.jsx` combines category selection and controlled search input with `useMemo`. Both conditions must match, and a reset action handles an empty result. Native `<details>` elements expose the goal, approach, and learning notes for each project.

`Navbar.jsx` uses state for the mobile menu. Anchor links provide section navigation without requiring server-side routing. `Contact.jsx` copies the GitHub profile URL, handles clipboard failures, and uses `useRef` and an effect cleanup for the feedback timer. Contact is through GitHub; no email-delivery service is configured.

Tailwind is integrated with `@tailwindcss/vite` and `@import 'tailwindcss'`. Utility classes handle shared flex, spacing, wrapping, and screen-reader-only labels. Custom CSS supplies the visual system, responsive compositions, and theme tokens. Fonts are self-hosted through Fontsource; icons come from Lucide. The featured preview and project panels use actual screenshots captured from the live sites. Re-capture with `node scripts/capture-projects.mjs` (Microsoft Edge required); provenance is stored in `public/screenshots/sources.json`.

## Requirement map

| Requirement | Implementation |
| --- | --- |
| React + Vite + Tailwind | package.json, vite.config.js, src/styles.css |
| Reusable components | src/components/ |
| Arrays, maps, stable keys | src/data.js, Projects.jsx, About.jsx, Navbar.jsx |
| Props destructuring | Navbar({ theme, onToggleTheme }), Project({ project }) |
| Persistent theme | App.jsx and index.html |
| Multiple interactions | Category filters, search, project details, mobile menu, copy link |
| Section navigation | #work, #about, #contact anchors |
| USERDES / WEBPROG projects | Give & Take Bootstrap (Activity 4) and React implementation |
| Responsive UI | Mobile, tablet, and desktop layouts; reduced-motion support |
| Public hosting | GitHub Actions Pages workflow |

## Checks

Browser tests cover filters, search, empty results, expanded details, theme persistence, mobile navigation, JavaScript errors, and horizontal overflow at 375px, 768px, and 1440px. Screenshots include both themes. Tests use a local Microsoft Edge installation; change `launchOptions.executablePath` in `playwright.config.js` for another OS or browser installation.

```sh
pnpm exec playwright test
pnpm exec prettier --check src index.html vite.config.js playwright.config.js tests
```

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`. It installs the locked dependencies, builds `dist/`, uploads it, and deploys through GitHub Pages. The repository's Pages source must be **GitHub Actions**. Vite's base is `/developer-portfolio/`; update it if the repository name changes.

The optional live GitHub API feature is not included; project content is bundled and remains available without API requests. `node_modules`, build output, and environment files are ignored.

## Update content

Edit `src/data.js` to update project descriptions, technology lists, and project links. Personal introduction copy is in Hero.jsx and About.jsx. Only a supplied GitHub profile is listed; add an email or LinkedIn link when available.

## Coursework demos

The five supplied activities are hosted under `public/activities/activity-1/` through `activity-5/`. Activity 4 is Userdes Bootstrap. These files preserve the supplied coursework, including its own styles and interactions; Bootstrap and Google Fonts resources need an internet connection. The Bootstrap demo simulates data in browser storage and has no live backend. Each activity has demo and source links in the portfolio. The Supabase Give & Take entry and GeoMaster are no longer listed. The navigation wordmark is `vxnce`.
