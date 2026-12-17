# Instructions for Codex — The Lead Bridge

## Objective
Build a complete, polished, responsive, four-page static corporate presence website for The Lead Bridge. It introduces the brand, explains what it stands for, and encourages enquiries and partnerships through WhatsApp. This is not a marketplace launch.

## Read before coding
Read all `brief/` files and inspect the provided images. Read the Matrox design references listed in `brief/02-design.md` if accessible. Use the local Matrox repo or a read-only checkout outside this project; never modify Matrox. Confirm what was accessible in the final report.

## Architecture decision
Use Astro with TypeScript and ordinary CSS, statically generated, matching the working Matrox architecture. Astro is a build-time tool, not a backend. Do not add React, Django, a database, authentication, a CMS, paid services, serverless functions, WhatsApp Business API, or a Netlify form handler. If an existing Lead Bridge project already has an equivalent static architecture, inspect it and preserve it unless migration is necessary. Keep dependencies minimal. Use npm and a lockfile; use Node 22.12+ compatible dependencies. Do not blindly copy Matrox source or pin its historical versions without checking compatibility.

## Implementation sequence
1. Inspect workspace and references; plan routes, shared layout, brand tokens, assets and copy.
2. Implement shared layout, adaptive header, footer, responsive grid, editorial sections and motion.
3. Implement Home `/`, About `/about-us/`, What We Do `/what-we-do/`, Contact `/contact/`.
4. Implement the form and direct WhatsApp/email/Facebook links from one typed config source.
5. Add page metadata, 404, accessibility, asset optimization, deployment configuration and README.
6. Run `npm run build`, review all routes at desktop/mobile widths, test form URL generation and keyboard navigation. Fix defects before reporting. Do not claim a test passed unless run.

## Non-negotiables
- Preserve exact brand name, tagline, motto and confirmed contacts in site-config.json. Never use household supplies as the business category or the alternate screenshot number.
- No fake testimonials, clients, partnerships, order volumes, achievements, team bios, product listings or promises of services not yet established. Mission/vision/values are draft owner-review copy.
- Distinct identity: use Matrox as design inspiration, not a clone. No Matrox logos, business data, infrastructure photography, orange branding or contact information in the output.
- No screenshot as a header logo or full-page hero. If no standalone logo, create an accessible typographic placeholder, not an invented official logo. Clearly record it as provisional in README.
- No placeholder links or broken buttons. No fabricated domain or Facebook URL. No publishing, account changes, GitHub pushes, or domain purchases without explicit user instruction.
- Use plain, concise British English appropriate for Zambia. Keep content readable and professional.
- Form opens WhatsApp with encoded text; visitors must press Send themselves. Never display a false 'message sent' confirmation.
- No external tracking or contact-data storage by default. No secret keys required.

## Search and deployment checks
- Keep titles and descriptions specific to each page. Use the approved HTTPS origin for self-canonical public URLs and include only those pages in the XML sitemap. Keep homepage structured data factual and based on confirmed business details.
- Use the exact name The Lead Bridge in the homepage `WebSite` structured data and `og:site_name`. Keep the branded square PNG favicon crawlable at `/favicon.png` and linked from the homepage.
- Keep preview builds non-indexable and crawlable so Google can read `noindex`. Publish the sitemap and its `robots.txt` declaration for the indexable production build. Keep the 404 and verification file out of the sitemap.
- Preserve the Google Search Console verification file at the exact public path and keep its contents intact. Verify the file and sitemap on the deployed domain and submit the sitemap in Search Console after deployment approval. The README records the release steps.

## Expected final report
List files/routes implemented, design decisions, actual checks run and outcomes, launch blockers (owner copy approval, final logo, final domain, approved imagery), and local preview command. Leave the source ready for deployment, but do not deploy. Update README with maintenance and deployment instructions.
