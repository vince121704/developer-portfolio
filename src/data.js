export const profile = {
  name: "Vince Andrew Lacuesta",
  github: "https://github.com/vince121704",
  username: "vince121704",
};
export const skills = [
  {
    name: "Frontend",
    items: ["React", "JavaScript", "HTML & CSS", "Tailwind CSS"],
  },
  {
    name: "Tools & workflow",
    items: ["Vite", "Git & GitHub", "GitHub Pages", "Responsive design"],
  },
  {
    name: "Exploring",
    items: ["Supabase", "MySQL", "Flutter", "UI/UX design"],
  },
];
export const projects = [
  {
    id: "give-take-react",
    title: "Give & Take",
    category: "React",
    type: "WEBPROG · React implementation",
    summary:
      "A peer-tutoring website that connects the APC community through shared learning.",
    tags: ["React", "Vite", "Tailwind CSS"],
    repo: "https://github.com/vince121704/give-and-take-react",
    live: "https://vince121704.github.io/give-and-take-react/",
    image: "give-take.webp",
    problem:
      "Help students find peer support in a clear and approachable interface.",
    approach:
      "Translate the Give & Take concept into reusable React components, with responsive pages and a consistent Tailwind CSS visual system.",
    learning:
      "Organizing a React application and turning a design concept into a usable web experience.",
  },
  {
    id: "activity-1",
    title: "What I Did This Weekend",
    category: "Web",
    type: "WEBPROG · Activity 1",
    summary:
      "A personal weekend reflection presented as a simple, styled HTML page.",
    tags: ["HTML", "Inline CSS"],
    artTitle: "A weekend,\nin words.",
    artCaption: "Activity 1 · HTML foundations",
    problem: "Present a personal reflection as a readable web page.",
    approach:
      "Use headings, paragraphs, horizontal rules, and inline styles to organize the weekend story.",
    learning:
      "Building a first page with HTML structure and basic visual styling.",
    live: `${import.meta.env.BASE_URL}activities/activity-1/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-1",
  },
  {
    id: "activity-2",
    title: "Personal Profile",
    category: "Web",
    type: "WEBPROG · Activity 2",
    summary:
      "A three-page personal site with a profile, skills, and contact information.",
    tags: ["HTML", "CSS", "Navigation"],
    artTitle: "A little\nabout me.",
    artCaption: "Activity 2 · A connected personal site",
    problem: "Organize personal information across a small website.",
    approach:
      "Connect profile, skills, and contact pages with shared navigation and a common stylesheet.",
    learning:
      "Using external CSS and relative links to keep multiple pages consistent.",
    live: `${import.meta.env.BASE_URL}activities/activity-2/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-2",
  },
  {
    id: "activity-3",
    title: "Rhythm Game Blog",
    category: "Web",
    type: "WEBPROG · Activity 3",
    summary:
      "A newspaper-style blog with ten rhythm-game articles, a CSS Grid layout, and a mobile-friendly reading experience.",
    tags: ["HTML", "CSS Grid", "Responsive design"],
    artTitle: "Find your\nrhythm.",
    artCaption: "Activity 3 · Grid and mobile",
    problem:
      "Make a collection of rhythm-game articles easy to explore and read.",
    approach:
      "Create Home, Articles, and About pages plus ten individual posts. Use CSS Grid for the article layout and a media query to stack it on mobile.",
    learning:
      "Building responsive editorial layouts and maintaining navigation across a larger set of pages.",
    live: `${import.meta.env.BASE_URL}activities/activity-3/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-3",
  },
  {
    id: "activity-4",
    title: "Give & Take — Bootstrap",
    category: "UI/UX",
    type: "WEBPROG · Activity 4 · USERDES project",
    summary:
      "The Bootstrap version of the APC peer-tutoring project, with tutor discovery, booking screens, and student and tutor dashboards.",
    tags: ["Bootstrap", "JavaScript", "UI/UX"],
    artTitle: "Learn.\nShare. Grow.",
    artCaption: "Activity 4 · Give & Take",
    problem:
      "Adapt the Give & Take tutoring experience into a responsive Bootstrap website.",
    approach:
      "Combine Bootstrap navigation, forms, cards, and accordions with the APC visual identity. Browser storage simulates accounts, bookings, and messages; this is a frontend demonstration without a live backend.",
    learning:
      "Applying Bootstrap components while keeping a consistent user experience across tutoring workflows.",
    live: `${import.meta.env.BASE_URL}activities/activity-4/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-4",
  },
  {
    id: "activity-5",
    title: "Mini Expense Tracker",
    category: "Web",
    type: "WEBPROG · Activity 5",
    summary:
      "A browser-based expense tracker with validated entries, category filters, title search, and persistent local storage.",
    tags: ["JavaScript", "localStorage", "Forms"],
    artTitle: "Small spends.\nClear totals.",
    artCaption: "Activity 5 · Everyday JavaScript",
    problem:
      "Track everyday expenses and see a running total of the currently visible records.",
    approach:
      "Render expense objects dynamically, validate title and amount inputs, filter by category and search, and save entries locally. Format totals in Philippine pesos.",
    learning:
      "Combining DOM updates, event handlers, array methods, validation, and browser storage in one small application.",
    live: `${import.meta.env.BASE_URL}activities/activity-5/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-5",
  },
];
