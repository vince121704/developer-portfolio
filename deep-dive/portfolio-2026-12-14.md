# Portfolio simplification — compact AntiVibe review

## Overview
The portfolio keeps the midterm requirements and removes redundant controls. Dark mode is the default; the small light/dark toggle remains because the rubric requires a persistent choice. The layout stays simple and uses actual project screenshots.

## Key components
- `src/App.jsx` — composes the page and keeps the theme state and persistence in one place.
- `src/components/Navbar.jsx` — receives destructured theme props and handles the mobile menu.
- `src/components/Projects.jsx` — derives search results, maps projects with stable IDs, and uses native expandable details.
- `src/components/Contact.jsx` — maps direct email, GitHub, and LinkedIn links; no timer or clipboard state is needed.
- `src/styles.css` — defines theme colors and the desktop/mobile layouts without extra visual effects.

## Concepts: what and why
- React hooks are used for theme persistence, the mobile menu, and project search. They are acknowledged here rather than re-explained, following the skill’s known-concepts configuration.
- **Controlled search:** the input value comes from state, keeping the visible query and results in sync. `useMemo` derives results from the query. With six projects, its speed benefit is small; it demonstrates the class topic without adding an API or another state value for results.
- **Stable keys and props:** each project is an object passed into `Project({ project })`, with its ID as the key. This keeps content separate from repeated markup.
- **Native details:** the browser already provides accessible expand/collapse behavior, so a separate modal and modal state are unnecessary.
- **Theme initialization:** index.html reads the saved choice before React mounts. Without a saved choice, it uses dark. App’s effect saves subsequent changes. This avoids a light flash while preserving the rubric’s light/dark requirement.
- **Direct contact links:** mailto opens an email app; GitHub and LinkedIn open the supplied profiles. A form would need a sending service, which the rubric does not require.

Other supporting files: `src/data.js` holds project, skill, and profile content; `index.html` initializes the theme; the remaining section components supply the introduction, background, and footer.

## Follow-up simplification
The optional More info sections were removed. Project tags now name languages and frameworks only. Search and the mobile menu remain the two required extra interactions. Project metadata uses dashes rather than middle dots.
