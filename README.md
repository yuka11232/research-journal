# Nihal Alakbarova — Research Journal

A complete Next.js App Router portfolio with a botanical field-journal visual identity, six project pages, two research pages, filterable work, original photographic archives, accessible image viewers and responsive navigation.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Next.js. On Windows PowerShell where npm scripts are restricted, use `npm.cmd` in place of `npm`.

## Production checks and preview

```sh
npm run typecheck
npm run build
npm run preview
```

The production preview serves the exported site at http://127.0.0.1:3000. Build output is in `out/` and includes all project and research pages. No application server, database, API keys or remote font requests are required at runtime.

## Deploy to Vercel

1. Push this project directory to your Git repository, excluding node_modules, .next, out, and the original source archive.
2. Import the repository in Vercel. Choose the Next.js framework preset, install command `npm ci`, and build command `npm run build`. Next's static export produces `out/`.
3. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin, without a trailing slash, before building. It controls canonical metadata, the sitemap and robots.txt. A value is documented in `.env.example`.
4. Deploy. Check the homepage and a direct project URL after deployment. Add a custom domain through Vercel's project settings if desired.

For any static hosting provider, upload the contents of `out/` and preserve directory indexes and `404.html`. Sites hosting configuration is tracked in `.openai/hosting.json`; preserve that identity when updating the existing hosted Site.

## Edit content

- `src/data/content.ts`: biography, verified contact email, project roles, summaries, page sections, photographs, research, recognition and external links.
- `src/app/globals.css`: visual design, responsive layouts and reduced-motion settings.
- `src/components/`: reusable navigation, hero, project preview, research, gallery, entry page, progress indicator and footer.
- `public/images/`: optimized WebP assets with responsive smaller versions.
- `public/fonts/`: self-hosted editorial, body and monospace fonts with their OFL licenses.
- `docs/asset-manifest.json`: source filename and image dimensions.
- `docs/content-review.md`: source evidence, boundaries and items excluded pending verification. Not part of the published output.

Add a project to `projects` or a research entry to `research`; static routes and the sitemap are generated automatically. Photo objects need descriptive alternative text, a factual caption and the actual image dimensions. New gallery assets should include a matching `-small.webp` file.

## Interactions and accessibility

Project filters are native buttons with pressed states and a live result count. The mobile menu supports Escape and traps keyboard focus while open. Image viewers support previous/next buttons, left/right arrow keys, Escape, thumbnails, a visible loading state and focus restoration. The site includes skip navigation, semantic landmarks, image descriptions, labelled navigation, visible focus states and reduced-motion support. The email link opens the visitor's email client.

## Verification

Production compilation and TypeScript checks pass. `python scripts/check-export.py` checks exported pages, local links, fragment destinations, image sources, SEO metadata and accidental sensitive content. See `docs/verification.md` for the completed visual and interaction checks and any remaining limits. Lighthouse scores should be measured against the final deployment; no unmeasured score is claimed.

## Source material

All photography comes from the user's archive. Additional project context comes from the supplied CV and LINKS.docx. AZERTAC coverage and project websites are linked where relevant. The original PDF and source documents contain personal information and remain outside `public/`.
