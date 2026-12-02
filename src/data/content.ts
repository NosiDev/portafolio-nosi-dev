export type Lang = "es" | "en";

export const NETWORKS = [
  "InfernalMC",
  "OlympusPvP",
  "DixPvP",
  "CentryHCF",
  "MininMC",
  "LivePvP",
  "ZenithMC",
  "SharkMC",
  "MoonWolf",
  "WaveHCF",
  "EvilMC",
  "AtlasMC",
  "RankedRIP",
];

export const STACK = [
  ["backend", ["Node.js", "PHP", "Java", "SQL", "REST APIs"]],
  ["frontend", ["HTML", "CSS", "JavaScript", "React", "Astro", "Tailwind CSS"]],
  ["infra", ["Linux", "Nginx", "Docker", "Cloudflare", "Tailscale"]],
  ["tools", ["Git", "GitHub", "VS Code"]],
] as const;

export const COFFEE = [
  "   ) )",
  "  ( (",
  " .-----. ",
  "|  java |]",
  " \\       /",
  "  '-----'",
].join("\n");

export type Project = {
  id: string;
  name: string;
  url?: string;
  es: string;
  en: string;
};

export const PROJECTS: Project[] = [
  {
    id: "hcd",
    name: "HCDSaladillo",
    url: "https://ahorasaladillo-diariodigital.com.ar/estudiantes-de-la-escuela-tecnica-de-saladillo-crearon-herramienta-digital-para-consultar-proyectos-del-concejo-deliberante/",
    es: "Plataforma web del Honorable Concejo Deliberante de Saladillo para consultar proyectos legislativos. Destacada por medios locales.",
    en: "Web platform for Saladillo's Honorable Deliberative Council to consult legislative projects. Featured by local media.",
  },
  {
    id: "hacelo",
    name: "Hacelo Corto",
    es: "Sitio oficial del Festival Internacional de Cortos Itinerante. Desarrollo y mantenimiento.",
    en: "Official website of the International Traveling Short Film Festival. Development and maintenance.",
  },
  {
    id: "scout",
    name: "Grupo Scout Papa Francisco",
    url: "https://papafrancisco.online",
    es: "Sitio institucional del grupo scout.",
    en: "Institutional website for the scout group.",
  },
  {
    id: "edu",
    name: "Educational & Institutional",
    es: "Sitios, sistemas internos y soluciones digitales para escuelas y organizaciones locales.",
    en: "Websites, internal systems and digital solutions for schools and local organizations.",
  },
];

/* GitHub: API pública, sin token.
   Cambiá auto: true para que cargue sola al abrir la página. */
export const GH = {
  user: "NosiDev",
  auto: false,
  max: 6,
};

const EXP_ES = [
  "Software institucional",
  "Plataformas web públicas y privadas",
  "Backend y APIs REST",
  "Administración de servidores Linux",
  "Infraestructura y despliegues",
  "5+ años en Minecraft",
  "Desarrollo freelance",
  "Mantenimiento y optimización",
];

const EXP_EN = [
  "Institutional software",
  "Public & private web platforms",
  "Backend & REST APIs",
  "Linux server administration",
  "Infrastructure & deployments",
  "5+ years of Minecraft",
  "Freelance development",
  "Maintenance & optimization",
];

export const EXPERIENCE: Record<Lang, string[]> = {
  es: EXP_ES,
  en: EXP_EN,
};

const indexed = (items: string[], prefix: string) =>
  Object.fromEntries(items.map((item, index) => [`${prefix}.${index}`, item]));

const projectTexts = (lang: Lang) =>
  Object.fromEntries(PROJECTS.map((project) => [`project.${project.id}`, project[lang]]));

export const T: Record<Lang, Record<string, string>> = {
  es: {
    "role": "Desarrollador Backend • Infraestructura • Redes",
    "about": "Empecé desarrollando plugins de Minecraft e infraestructura de servidores. Con el tiempo me expandí a backend, plataformas web, infraestructura y software institucional. Siempre construyendo, experimentando y aprendiendo.",
    ...indexed(EXP_ES, "exp"),
    "cmd.about": "cat sobre-mi.md",
    "cmd.projects": "ls proyectos/",
    "cmd.stack": "ls --icons stack/",
    "cmd.minecraft": "cat minecraft/LEEME.md",
    "cmd.github": "gh repo list NosiDev",
    "cmd.education": "cat educacion.txt",
    "cmd.contact": "./contacto.sh",
    "minecraft": "5+ años en 13+ networks. Plugins, sistemas custom, administración de servidores, infraestructura y optimización.",
    "owner": "Desarrollador • Dueño",
    "education": "Técnico en Programación · Escuela Técnica General Savio N°1 · 2020–2026",
    "educationNext": "Próximo: Tecnicatura en Redes y Telecomunicaciones",
    "motto": "Construyendo cosas, rompiendo cosas, aprendiendo de ambas.",
    ...projectTexts("es"),
    "gh.load": "▶ cargar desde GitHub",
    "gh.loading": "cargando...",
    "gh.retry": "reintentar",
    "gh.error": "No se pudo conectar con GitHub (sin conexión o límite de requests).",
    "gh.repos": "repos",
    "gh.followers": "seguidores",
    "gh.stars": "estrellas",
    "gh.top": "repos destacados",
    "gh.recent": "actividad reciente",
    "gh.today": "hoy",
    "gh.noRepos": "No hay repositorios públicos para mostrar.",
    "gh.noLangs": "Todavía no hay lenguajes detectados.",
    "gh.noActivity": "sin actividad reciente",
    "gh.noscript": "Necesitás JavaScript para cargar los datos de GitHub.",
    "a11y.skip": "Saltar al contenido",
  },
  en: {
    "role": "Backend Developer • Infrastructure • Networks",
    "about": "Started developing Minecraft plugins and server infrastructure. Over time expanded into backend, web platforms, infrastructure and institutional software. Always building, experimenting and learning.",
    ...indexed(EXP_EN, "exp"),
    "cmd.about": "cat about.md",
    "cmd.projects": "ls projects/",
    "cmd.stack": "ls --icons stack/",
    "cmd.minecraft": "cat minecraft/README.md",
    "cmd.github": "gh repo list NosiDev",
    "cmd.education": "cat education.txt",
    "cmd.contact": "./contact.sh",
    "minecraft": "5+ years across 13+ networks. Plugins, custom systems, server administration, infrastructure and optimization.",
    "owner": "Developer • Owner",
    "education": "Technical Programming Degree · Escuela Técnica General Savio N°1 · 2020–2026",
    "educationNext": "Next: Associate Degree in Networks & Telecommunications",
    "motto": "Building things, breaking things, learning from both.",
    ...projectTexts("en"),
    "gh.load": "▶ load from GitHub",
    "gh.loading": "loading...",
    "gh.retry": "retry",
    "gh.error": "Could not reach GitHub (offline or rate limit).",
    "gh.repos": "repos",
    "gh.followers": "followers",
    "gh.stars": "stars",
    "gh.top": "top repos",
    "gh.recent": "recent activity",
    "gh.today": "today",
    "gh.noRepos": "No public repositories to show.",
    "gh.noLangs": "No languages detected yet.",
    "gh.noActivity": "no recent activity",
    "gh.noscript": "You need JavaScript to load the GitHub data.",
    "a11y.skip": "Skip to content",
  },
};
