export const site = {
  name: "Giacomo Mariuzza",
  headlineRole: "AI Solutions Consultant",
  role: {
    en: "AI Solutions Consultant | AI Developer",
    it: "AI Solutions Consultant | AI Developer"
  },
  tagline: {
    en: "Artificial intelligence, consulting and digital transformation.",
    it: "Intelligenza artificiale, consulenza e trasformazione digitale."
  },
  description: {
    en: "Giacomo Mariuzza, AI Solutions Consultant working on business process analysis, feasibility assessment and applied AI solution design.",
    it: "Giacomo Mariuzza, AI Solutions Consultant. Analisi dei processi aziendali, valutazione di fattibilità e progettazione di soluzioni AI."
  },
  email: "giacomo.mariuzza@outlook.it",
  emailLabel: "giacomo.mariuzza [at] outlook.it",
  linkedin: "https://www.linkedin.com/in/giacomo-mariuzza-9a7228363/?skipRedirect=true",
  github: "https://github.com/Giacomo7000",
  cvPath: {
    en: "/cv/CV_Giacomo_Mariuzza_english.pdf?v=20261214",
    it: "/cv/CV_Giacomo_Mariuzza_italiano.pdf?v=20261214"
  },
  url: import.meta.env.PUBLIC_SITE_URL || "https://giacomo7000.github.io"
};

export const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/experience", key: "experience" },
  { href: "/fieldwork", key: "contributions" },
  { href: "/projects", key: "projects" },
  { href: "/archive", key: "archive" },
  { href: "/contact", key: "contact" }
] as const;

export type NavKey = typeof navItems[number]["key"];
export type Lang = "en" | "it";
