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
2. Set `siteUrl` in `brief/site-config.json` to the approved HTTPS origin. Set `previewNoindex` to `false` when indexing is approved. Netlify non-production builds keep `noindex` even after this switch. Add the approved social card to `public/images/` and return its path, MIME type, dimensions and alt text from `getApprovedShareImage()` in `src/config/site.ts`. Use a 1200 × 630 JPEG or PNG where possible. [Site configuration](brief/site-config.json)
3. Build and preview the launch configuration. Check that `/sitemap.xml` lists the four public pages using their canonical URLs and that `robots.txt` points to it. Confirm the homepage declares The Lead Bridge as its site name and links to the branded PNG favicon. Check the `Organization` structured data, `og:url`, and the configured share image. Request a missing path and confirm HTTP 404 and `noindex`.
4. After explicit deployment approval, connect [The Lead Bridge repository](https://github.com/Jooshua07/theleadbridgewebsite) to its Netlify site. The included `netlify.toml` builds with Node 22, publishes `dist/`, and configures static security headers. Set the approved domain and HTTPS in Netlify and verify headers, routes and contact links on that host.
5. On the approved origin, check that `/google8f2689bf94dd8965.html` returns HTTP 200 and the original verification content without authentication. Finish ownership verification for the matching URL-prefix property, submit `/sitemap.xml` in Search Console, and run URL Inspection on the homepage. Keep the verification file in place for continued ownership verification. [Google Search Console verification](https://support.google.com/webmasters/answer/9008080) · [Google sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

The approved production origin is `https://theleadbridge.netlify.app`. The Netlify production build publishes `/sitemap.xml`. Google Business Profile setup is a separate task.
