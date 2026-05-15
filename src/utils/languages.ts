export interface Language {
  name: string;
  iconName: string;
  className?: string;
}

export const languages: Record<string, Language> = {
  angular: {
    name: "Angular",
    iconName: "angular",
  },
  astro: {
    name: "Astro",
    iconName: "astro",
  },
  bootstrap: {
    name: "Bootstrap",
    iconName: "bootstrap",
  },
  cloudflare: {
    name: "Cloudflare",
    iconName: "cloudflare",
  },
  html: {
    name: "HTML 5",
    iconName: "html",
  },
  javascript: {
    name: "JavaScript",
    iconName: "javascript",
  },
  mongo: {
    name: "MongoDb",
    iconName: "mongo",
  },
  mysql: {
    name: "MySQL",
    className: "bg-[#f6ece1]!",
    iconName: "mysql",
  },
  wordpress: {
    name: "Wordpress",
    iconName: "wordpress",
  },
  node: {
    name: "Node.js",
    iconName: "node",
  },
  tailwind: {
    name: "Tailwind CSS",
    iconName: "tailwind",
  },
  figma: {
    name: "Figma",
    iconName: "figma",
  },
  firebase: {
    name: "Firebase",
    iconName: "firebase",
  },
  markdown: {
    name: "Markdown",
    iconName: "markdown",
  },
  php: {
    name: "PHP",
    iconName: "php",
  },
  sass: {
    name: "Sass",
    iconName: "sass",
  },
  ts: {
    name: "TypeScript",
    iconName: "typescript",
  },
  git: {
    name: "Git",
    iconName: "git",
  },
  css: {
    name: "CSS",
    iconName: "css",
  },
  vercel: {
    name: "Vercel",
    iconName: "vercel",
  },
  netlify: {
    name: "Netlify",
    iconName: "netlify",
  },
  gatsby: {
    name: "Gatsby",
    iconName: "gatsby",
  },
  windsurf: {
    name: "Windsurf",
    iconName: "windsurf-logo",
  },
  cursor: {
    name: "Cursor",
    iconName: "cursor-ia",
  },
  deepseek: {
    name: "DeepSeek",
    iconName: "deepseek",
  },
  python: {
    name: "Python",
    iconName: "python",
  },
  // Ahmed Tarek's stack
  c: {
    name: "C",
    iconName: "c",
    className: "bg-[#1a1a2e]!",
  },
  cplusplus: {
    name: "C++",
    iconName: "cplusplus",
    className: "bg-[#004482]!",
  },
  cmake: {
    name: "CMake",
    iconName: "cmake",
    className: "bg-[#064f8c]!",
  },
  linux: {
    name: "Linux",
    iconName: "linux",
    className: "bg-[#1a1a1a]!",
  },
  postgresql: {
    name: "PostgreSQL",
    iconName: "postgresql",
    className: "bg-[#336791]!",
  },
  express: {
    name: "Express.js",
    iconName: "express",
    className: "bg-[#1a1a1a]!",
  },
  nextjs: {
    name: "Next.js",
    iconName: "nextjs",
    className: "bg-[#1a1a1a]!",
  },
  docker: {
    name: "Docker",
    iconName: "docker",
    className: "bg-[#0db7ed]!",
  },
  postman: {
    name: "Postman",
    iconName: "postman",
    className: "bg-[#ef5b25]!",
  },
  csharp: {
    name: "C#",
    iconName: "csharp",
    className: "bg-[#68217a]!",
  },
  dotnet: {
    name: ".NET",
    iconName: "dotnet",
    className: "bg-[#512bd4]!",
  },
  sqlserver: {
    name: "SQL Server",
    iconName: "sqlserver",
    className: "bg-[#cc2927]!",
  },
};

export const getLanguage = (lang: string): Language => {
  return languages[lang] || languages.html;
}; 