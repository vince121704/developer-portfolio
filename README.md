# Portfolio Code Explanation

This portfolio is a React single-page application. Vite handles JSX and bundles the files, while Tailwind CSS and a custom stylesheet handle the layout and colors.

## How the page is put together

`index.html` contains the root element. In `src/main.jsx`, `createRoot()` connects React to that element and renders `App` inside `React.StrictMode`.

`src/App.jsx` brings the page sections together:

- `Navbar` contains the navigation links, mobile menu, and theme button.
- `Hero` contains the introduction and the link to the projects section.
- `Projects` shows the project screenshots, descriptions, and links.
- `About` contains the background information and skills.
- `Contact` shows the school email, GitHub, and LinkedIn links.
- `Footer` contains the vxnce text and the back-to-top link.

Each section is a separate component in `src/components/`, so the page is easier to follow and edit.

## Dark and light mode

The page starts in dark mode when there is no saved preference. A script in `index.html` checks `localStorage` before React renders. If the saved value is `light`, it sets the page to light mode; otherwise, it uses dark mode.

`App.jsx` keeps the current theme in `useState`. It passes `theme` and `onToggleTheme` to `Navbar`. The navbar receives them through destructured props:

```jsx
function Navbar({ theme, onToggleTheme })
```

Clicking the theme button changes the state. A `useEffect` with `[theme]` as its dependency updates the HTML element's `data-theme` attribute and saves the value in `localStorage`. The saved choice stays after a refresh. Storage access is wrapped in `try/catch`, so the page still works if storage is unavailable.

## Project and skill data

`src/data.js` stores the profile information, skills, and projects. Projects and skills are arrays of objects instead of repeated JSX.

`Projects.jsx` uses `.map()` to create a `Project` component for each search result:

```jsx
filtered.map((project) => (
  <Project key={project.id} project={project} />
))
```

The project ID is the unique key. `Project({ project })` receives the object through props, then destructures the title, description, and links. Technology names remain in the data for search but are not displayed as separate labels. `About.jsx` follows the same pattern for the skill groups and their lists.

## Project search

`Projects.jsx` stores the search text in a `query` state variable. The input is controlled: its `value` comes from `query`, and `onChange` updates that state.

`useMemo` filters the projects whenever `query` changes. It checks the title, description, and technology tags. Both the project text and the query are converted to lowercase, so capitalization does not affect the search. `trim()` removes extra spaces from the ends of the query.

If nothing matches, the page shows a message and a Clear search button. That button sets the query back to an empty string, which shows all projects again.

## Navigation and mobile menu

Navigation uses anchor links such as `#work`, `#about`, and `#contact`. These match the section IDs, so visitors can move around the page without a separate route for each section.

`Navbar.jsx` uses an `open` state variable for the mobile menu. The menu button toggles it, and choosing a navigation link closes it. The conditional class controls whether the menu is visible. `aria-expanded` reflects the menu's current state.

The navigation links come from an array and are rendered with `.map()`, using each section ID as the key.

## Contact links and screenshots

`Contact.jsx` builds a list of links from the profile data and renders them with `.map()`. The school email uses `mailto:`, which opens an email application. GitHub and LinkedIn use HTTPS links and open in a new tab with `rel="noreferrer"`.

Project images are real screenshots in `public/screenshots/`. Their paths are built from each project's ID and `import.meta.env.BASE_URL`. The images have alt text, fixed width and height attributes, and lazy loading. Each screenshot links to the corresponding project website.

## Styling and responsiveness

`src/styles.css` imports Tailwind CSS. Components use utilities such as `flex`, `gap-5`, and `sr-only`. The custom CSS defines the page width, project layout, buttons, and theme colors. A local `@font-face` loads a Latin WOFF2 subset of HYWenHei Extended, based on Genshin’s in-game font. The navy and gold palette, pale rounded buttons, and small SVG star give the page a simple Genshin-inspired theme. The star is decorative and hidden from screen readers.

CSS variables hold the colors. The `[data-theme="dark"]` selector changes those variables for dark mode, so components use the same styles in either theme.

On wider screens, each project has its screenshot beside its description. At widths of 700 pixels or less, the screenshot and description stack into one column, the navigation switches to a menu, and the skill groups stack. Focus styles and a skip-to-content link help with keyboard navigation.

## Vite configuration

`vite.config.js` includes the React and Tailwind plugins. Its `base` value is `/developer-portfolio/`, which gives the generated asset URLs the correct prefix for the repository's GitHub Pages address.
