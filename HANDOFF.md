# The Lead Bridge project handoff

Update this file when a design or technical decision changes, a test is repeated, or an owner approval is received. Record what changed, why it changed, and the verification still outstanding.

## State and design decisions

- The four public routes and static 404 are implemented. `AGENTS.md` explains the project rules and `README.md` gives the run and release commands. The original scope and acceptance files are kept in the owner's local `brief/` folder.
- The website has its own GitHub repository with `main` as the primary branch. The repository includes the build configuration and visitor-facing contact settings. The original brief archive, draft brief documents and reference screenshots are kept locally because the repository is public. [The Lead Bridge repository](https://github.com/Jooshua07/theleadbridgewebsite)
- Matrox's read-only source at `61c48bd6c88b32543b4062b30e26cb3631da199b` was available. Reviewed its home and contact pages, shared layout, editorial component, stylesheet, motion script, Astro/Netlify configuration and README. The repository does not list a hosted homepage. The design follows Matrox's near-viewport hero, adaptive header, offset editorial panels, restrained scroll movement and short native page transitions. Palette, artwork, content and enquiry workflow were built for The Lead Bridge. [Matrox reference repository](https://github.com/Jooshua07/matroxrltd)
- The three brand reference images informed the navy, gold and bridge motif. `assets/ASSETS.md` records the original temporary artwork, the provisional wordmark and favicon, and the local fonts. Retain the text-based identity until an approved standalone logo is supplied.
- `brief/site-config.json` is the shared source of contact details and launch settings. `src/config/enquiry.ts` formats the WhatsApp draft with literal line breaks and percent encodes it. `src/scripts/enquiry.ts` handles input validation and enables the initially disabled submit button. The inputs carry no submission names and Netlify's CSP prohibits native form submissions.
- Keep handoff and CTA links in normal static HTML. The mobile menu uses native `details`. The sticky header falls back to solid without JavaScript. CSS scroll-driven animation has an IntersectionObserver fallback and both respect reduced motion. Astro keeps CSS and browser modules external for the production CSP.
- `previewNoindex` is enabled and `siteUrl` is unset. `astro.config.mjs` supplies the canonical origin only to indexable builds and keeps Netlify preview and branch builds non-indexable. `src/pages/[seo].ts` advertises the four canonical URLs in the production sitemap. Preview crawlers can fetch pages and receive `noindex`; the preview build omits its sitemap and canonical URLs. The image-based share card awaits approved art.
- The homepage declares The Lead Bridge in `og:site_name` and in the indexable build's `WebSite` structured data. The accompanying `Organization` data uses the configured name, origin and email. `/favicon.png` is a square 96 × 96 export of the provisional Lead Bridge favicon linked from the homepage. Keep that address stable when the final artwork is approved.
- `public/google8f2689bf94dd8965.html` is the supplied Google Search Console verification file. Keep its name and contents intact so the deployed site serves it at `/google8f2689bf94dd8965.html`. Netlify applies a `noindex` response header to this file. Ownership verification requires HTTP 200 on the selected public Search Console property.
- `package.json` pins Astro's transitive Unifont dependency to 0.7.4 to retain the brief's Node 22.12 baseline. Unifont 0.7.5 adds Undici 8, which raises the minimum to Node 22.19. Review the override when upgrading Astro or changing the supported Node baseline. [Undici supported Node versions](https://github.com/nodejs/undici#long-term-support)

## Acceptance checks

Local verification on 10 December 2026 used Node 22.12.0 and 24.14.1, Astro 5.18.2, Chromium 158, Playwright and axe-core. The original acceptance criteria are in `brief/05-acceptance.md` in the owner's workspace.

| Result | Check and evidence |
| --- | --- |
| PASS | `npm install`, `npm run dev`, `npm run build` and `npm run preview`. The four built routes loaded with HTTP 200. A missing path returned the custom page with HTTP 404. The static build and `tsc --noEmit` also ran on the minimum supported Node 22.12.0 after the transitive dependency fix. |
| PASS | All internal link targets returned HTTP 200. No unexpected browser errors, failed resources or placeholder hrefs. Reviewed page copy and scanned `dist/` for disallowed brand references, the old phone number, and source materials. |
| PASS | Checked every page at 320, 375, 768, 1024 and 1440 CSS pixels with no horizontal overflow or clipped headings and buttons. Visually reviewed mobile and desktop screenshots for the shared layout, readable hero, overlaid editorial panels and stacked mobile form. |
| PASS | Verified the skip link, active navigation, mobile keyboard selection, Escape and focus restoration. Desktop header switched from transparent to solid and hero parallax stayed within 24 pixels. Verified the native scroll animation, browser navigation transition, reduced motion, and the IntersectionObserver fallback by forcing its feature check. |
| PASS | Checked one H1 per page, decorative image dimensions and hidden semantics, and form labels and input limits. Axe reported zero violations for the selected WCAG 2.0, 2.1 and 2.2 A/AA tags on all five pages at 375 and 1440 pixels. |
| PASS | Checked the configured WhatsApp recipient, email and Facebook URL. Exercised native required fields, whitespace-only inputs, focus on invalid input and preservation of entered values. Decoded the intercepted WhatsApp navigation and matched line breaks, Unicode, ampersands, apostrophes, plus signs, category, blank `Not specified` and a supplied organisation. |
| PASS | The desktop Chromium browser navigated in the same tab to the WhatsApp URL under the configured CSP, with the request intercepted before it reached WhatsApp. Confirmed static controls and direct contact links remain available with JavaScript disabled and that there are no form field names to submit. |
| PASS | Preview metadata, favicon and static Netlify configuration present. The preview build has no canonical URL or sitemap. In an isolated build with a test origin, the canonical URL, four sitemap entries and `robots.txt` sitemap reference were generated as expected. The custom 404 kept its `noindex`. |
| PASS | Local Chromium PerformanceObserver measured the final unthrottled 1440px home load at 876 ms LCP and 0 CLS. The built browser scripts are about 1.44 kB combined when gzipped. These are local measurements. |
| PASS | Source briefs and reference JPGs stay outside `dist/`. The site has no backend, storage, tracking or credentials. The README covers local commands, maintenance, asset sources, limitations and release steps. |
| NOT RUN | Installed WhatsApp app and live recipient account on an actual phone or desktop, live Facebook share resolution, and response headers on Netlify. Keep these for the owner review and approved deployment. |

On 17 December 2026, the SEO audit built and checked five configurations over local HTTP. The production simulation with a temporary test origin published the four canonical URLs, sitemap declaration and homepage structured data. Local review, review with an origin, and both simulated Netlify preview contexts returned `noindex` and omitted the sitemap and canonical URLs. Each configuration served the Lead Bridge PNG favicon and original Google verification file with HTTP 200, and a missing path returned HTTP 404. Live Search Console verification, sitemap submission and indexing are pending the approved deployment.

## Before launch

- Owner review of draft mission, vision, values, focus areas and all other page copy.
- Owner approval of final wordmark or standalone logo, colours, imagery and applicable licences, plus confirmation of the locality.
- Owner phone check for WhatsApp and the supplied Facebook share link. The site uses the approved WhatsApp number as provided.
- Final HTTPS origin, approved social card, canonical and crawler checks, and explicit permission to deploy. Follow the README release steps. Deployment and Google Business Profile work remain outside this build.
