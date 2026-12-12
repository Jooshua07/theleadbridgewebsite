# The Lead Bridge

The Lead Bridge is a four-page static site built with Astro, TypeScript and CSS. The enquiry form opens a prefilled WhatsApp conversation. Visitors review the message and press Send in WhatsApp.

## Run locally

Use Node.js 22.12 or later and npm. Run `npm ci` for a fresh setup from the lockfile, or use `npm install` when intentionally updating dependencies.

```sh
npm ci
npm run dev
```

Use `npm run build` to generate `dist/`, then `npm run preview` to serve the build. Both servers print their local preview address. To disable Astro's development telemetry, set `ASTRO_TELEMETRY_DISABLED=1` before running an Astro command. In PowerShell, use `$env:ASTRO_TELEMETRY_DISABLED = '1'`.

| Route | Source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/about-us/` | `src/pages/about-us.astro` |
| `/what-we-do/` | `src/pages/what-we-do.astro` |
| `/contact/` | `src/pages/contact.astro` |
| `404.html` | `src/pages/404.astro` |

## Maintain the site

- Edit confirmed contact details and brand copy in [site-config.json](brief/site-config.json). `src/config/site.ts` builds the shared links from those values. Keep the WhatsApp number in international digits without punctuation.
- Update page copy in `src/pages/`, shared components in `src/components/`, and design tokens and breakpoints in `src/styles/site.css`. The text wordmark and favicon are provisional pending approval of the final identity.
- Update the form options, field limits and draft message in `src/config/enquiry.ts`, with validation and same-tab handoff in `src/scripts/enquiry.ts`. The inputs have no HTML submission names. Direct WhatsApp and email links remain available without JavaScript.
- See the [asset manifest](assets/ASSETS.md) for artwork and font origins. The original brief and supplied screenshots are kept in the owner's workspace. The public repository includes the site configuration used at build time.
- See the [project handoff](HANDOFF.md) for design and implementation decisions, test evidence and open approvals.

## Release after approval

1. Approve the final copy, identity, imagery and licences. Confirm the displayed location and test the WhatsApp and Facebook handoffs on a phone. Recheck the query text without sending a real enquiry.
2. Choose the final HTTPS origin and set `siteUrl` in [site-config.json](brief/site-config.json). Add the approved social card to `public/images/` and return its path, MIME type, dimensions and alt text from `getApprovedShareImage()` in `src/config/site.ts`. Use a 1200 × 630 JPEG or PNG where possible. Builds have `noindex, nofollow` until `previewNoindex` is switched off. Public launch builds generate the sitemap and advertise it in `robots.txt` once the domain is configured.
3. Run the build and preview checks again. Verify canonical URLs, `og:url`, the share image, `robots.txt` and `/sitemap.xml`. Confirm the 404 page carries `noindex`.
4. After explicit deployment approval, connect [The Lead Bridge repository](https://github.com/Jooshua07/theleadbridgewebsite) to its Netlify site. The included `netlify.toml` builds with Node 22, publishes `dist/`, and configures static security headers. Set the approved domain and HTTPS in Netlify and verify headers, routes and contact links on that host.

The current build is for local review. Google Business Profile setup is a separate task.
