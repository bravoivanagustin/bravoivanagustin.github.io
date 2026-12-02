# bravoivanagustin.github.io

Personal site of Iván Agustín Bravo, in English (`/`) and Spanish (`/es/`).

Built with [Astro](https://astro.build) as a static site. The hero photo and the section flowers are drawn on canvas with ordered (Bayer) dithering. Texts for both languages live in `src/i18n/contenido.ts`.

## Development

Requires Node 22.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
