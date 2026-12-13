export const profile = {
  name: "Vince Andrew Lacuesta",
  github: "https://github.com/vince121704",
  username: "vince121704",
};
export const skills = [
  {
    name: "Web development",
    items: ["React", "JavaScript", "HTML & CSS", "Tailwind CSS"],
  },
  {
    name: "Tools",
    items: ["Vite", "Git & GitHub", "GitHub Pages", "Responsive design"],
  },
  {
    name: "Currently learning",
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
      "The React version of Give & Take, a peer-tutoring site for APC students.",
    tags: ["React", "Vite", "Tailwind CSS"],
    repo: "https://github.com/vince121704/give-and-take-react",
    live: "https://vince121704.github.io/give-and-take-react/",
    problem:
      "Help students find peer support in a clear and approachable interface.",
    approach:
      "I rebuilt Give & Take with React components and styled the pages with Tailwind CSS.",
    learning: "How to organize React components and pass data through props.",
  },
  {
    id: "activity-1",
    title: "What I Did This Weekend",
    category: "Web",
    type: "WEBPROG · Activity 1",
    summary:
      "A short page about my weekend. This was my first activity using HTML and inline CSS.",
    tags: ["HTML", "Inline CSS"],
    problem: "Present a personal reflection as a readable web page.",
    approach:
      "I used headings, paragraphs, horizontal rules, and inline CSS to format the page.",
    learning: "HTML structure and basic CSS styling.",
    live: `${import.meta.env.BASE_URL}activities/activity-1/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-1",
  },
  {
    id: "activity-2",
    title: "Personal Profile",
    category: "Web",
    type: "WEBPROG · Activity 2",
    summary:
      "A personal site with three pages: my profile, skills, and contact information.",
    tags: ["HTML", "CSS", "Navigation"],
    problem: "Organize personal information across a small website.",
    approach:
      "I linked the three pages together and used one stylesheet for all of them.",
    learning: "How to use external CSS and relative links across pages.",
    live: `${import.meta.env.BASE_URL}activities/activity-2/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-2",
  },
  {
    id: "activity-3",
    title: "Rhythm Game Blog",
    category: "Web",
    type: "WEBPROG · Activity 3",
    summary:
      "A blog about rhythm games with ten posts. I used CSS Grid and made the layout adjust for phones.",
    tags: ["HTML", "CSS Grid", "Responsive design"],
    problem:
      "Make a collection of rhythm-game articles easy to explore and read.",
    approach:
      "I made Home, Articles, and About pages, plus ten posts. CSS Grid handles the article layout, and a media query stacks it on phones.",
    learning: "CSS Grid, media queries, and navigation between pages.",
    live: `${import.meta.env.BASE_URL}activities/activity-3/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-3",
  },
  {
    id: "activity-4",
    title: "Give & Take — Bootstrap",
    category: "UI/UX",
    type: "WEBPROG · Activity 4 · USERDES project",
    summary:
      "Give & Take using Bootstrap. It has tutor listings, booking screens, and dashboards with demo data.",
    tags: ["Bootstrap", "JavaScript", "UI/UX"],
    problem:
      "Adapt the Give & Take tutoring experience into a responsive Bootstrap website.",
    approach:
      "I used Bootstrap for the navigation, forms, cards, and accordions. Accounts, bookings, and messages use browser storage as a demo, without a live backend.",
    learning: "How to use and customize Bootstrap components.",
    live: `${import.meta.env.BASE_URL}activities/activity-4/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-4",
  },
  {
    id: "activity-5",
    title: "Mini Expense Tracker",
    category: "Web",
    type: "WEBPROG · Activity 5",
    summary:
      "A small expense tracker. You can add expenses, search and filter the list, and save entries in your browser.",
    tags: ["JavaScript", "localStorage", "Forms"],
    problem:
      "Track everyday expenses and see a running total of the currently visible records.",
    approach:
      "JavaScript builds the list, checks inputs, and handles the filters. Entries are saved in localStorage and totals are shown in pesos.",
    learning: "DOM updates, array methods, form validation, and localStorage.",
    live: `${import.meta.env.BASE_URL}activities/activity-5/index.html`,
    repo: "https://github.com/vince121704/developer-portfolio/tree/main/public/activities/activity-5",
  },
];
