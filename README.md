# Personal Portfolio

The source for the static portfolio published at [Mido191020.github.io](https://mido191020.github.io/). The site is built with Astro and presents project, skills, timeline, about, and contact sections.

## Stack

- Astro 5 with static output.
- Preact integration for interactive components.
- Tailwind CSS 4 through the Vite plugin.
- Astro RSS and sitemap integrations.
- Alpine.js is also included for client-side interactions.

## Development

Requires Node.js and npm.

```sh
npm ci
npm run dev
```

The development server prints its local URL. To create and preview a production build:

```sh
npm run build
npm run preview
```

Astro writes the static site to `dist/`. The public site URL is configured in `astro.config.mjs`.
