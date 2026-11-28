# Verification record

## Completed

- Next.js optimized production build, including TypeScript compilation and static generation of all routes.
- Standalone TypeScript check (`npm run typecheck`).
- Export integrity check (`python scripts/check-export.py`): 12 exported HTML documents, 229 internal link references and 30 image references. Checks local routes, fragment targets, all original and responsive image assets, readable WebP files, font URLs, favicon assets, SEO metadata, language, one primary heading per page and private-data exclusions.
- All 18 source photographs and publication covers inspected together in a contact sheet; portrait, conference banner and recognition image additionally examined at full size.
- All four CV pages extracted; introduction and hyperlink relationships read from LINKS.docx.
- Original project websites and the resolved Youth Collective link returned HTTP 200. AZERTAC coverage was read and linked directly.
- Production homepage served locally with HTTP 200 and rendered in native Chrome.
- Desktop visual review at normal browser zoom: serif typography, portrait composition, botanical drawing, paper texture and navigation rendered. A small decorative horizontal overflow was corrected with clipping on the page body.
- Local fonts converted to WOFF2. Runtime fonts and photographs are served locally.
- Dependency installation audit reported zero vulnerabilities.

## Verification limits

The browser connector host was unavailable. Native Chrome allowed the initial desktop review; the window subsequently became minimized and the available wrapper could not restore it. Mobile emulation, browser-console inspection and interactive gallery/filter testing were therefore not completed. Their implementations were checked in source, but this is not a claim of a completed browser interaction test.

Lighthouse was not run. No numerical Lighthouse score or fully automated browser-audit result is claimed. Before a public admissions-facing launch, inspect the final deployment on a phone, exercise menu/filter/gallery keyboard behavior, and run Lighthouse against its deployed URL.

## Useful browser checks

1. At desktop, tablet and mobile widths, inspect the hero and all section headings for clipping.
2. Open and close mobile navigation; use Escape and Tab to verify focus stays in the menu while open.
3. Filter to Botany, Environment, Technology and Community; confirm the result count and matching project links.
4. Open Botanicals and project galleries; test thumbnails, arrow keys, Escape and return focus.
5. Follow a project link directly, reload it, and use its table of contents and next-entry link.
6. Enable reduced motion and confirm all content stays available without animation.
