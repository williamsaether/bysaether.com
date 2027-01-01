# BySaether.com

BySaether is William Sæther’s design and development studio. This Next.js App Router project serves English at `/` and Norwegian Bokmål at `/no`. Every public page has a counterpart in the other language.

## Local development

Use Node.js 22 or 24 and install from the committed lockfile.

```sh
npm ci
npm run dev
```

The development server defaults to [localhost:3000](http://localhost:3000). Use `.env.local` for local secrets. Keep it out of version control.

## Production checks

```sh
npm run lint
npm audit --omit=dev
npm run build
npm run start -- --hostname 127.0.0.1
```

From another terminal, run `npm run check:release`. Set `PORT` if the local server uses a different port. The check requests the production build on loopback, including requests with the product hostnames. It validates the sitemap, canonical and alternate URLs, language attributes, internal links, section anchors, subdomains, redirects, missing pages, Apple association and review demo. It sends no messages.

## Environment and deployment

Use a Next.js server deployment with Proxy support. Configure the following in the production environment.

| Variable | Purpose |
| --- | --- |
| `MAILGUN_API_KEY` | Server-side sending key for the EU Mailgun endpoint |
| `MAILGUN_DOMAIN` | Verified sending domain, e.g. `mg.bysaether.com` |
| `META_OEMBED_ACCESS_TOKEN` | Server-side token for the ReciGrab review demo |
| `META_APP_ID` and `META_APP_SECRET` | Used together if no explicit Meta token is set |
| `META_GRAPH_VERSION` | Optional Graph API version override |

The canonical production domain is `www.bysaether.com`. Keep the permanent redirect from `bysaether.com` to `www.bysaether.com` in the host configuration. Assign the `contact`, `codecore`, `codegrab`, `ferne`, `oneset` and `recigrab` subdomains to the same deployment. Verify DNS, TLS, Vercel Web Analytics and the sending domain in the hosting accounts before launch. Test both inboxes with an authorized submission after deployment. The in-process contact throttle is per server instance. Use host-level request limits for protection across instances.

## Routes and editing

- The shared page tree lives under `app/[locale]`. `proxy.ts` rewrites unprefixed paths internally to English. Do not link to the internal `/en` prefix. Use `localPath` from `data/locale.ts` for internal navigation.
- `app/Studio.tsx` renders the homepage. `app/services/Services.tsx` supplies both service views. The terrain animation uses the assets in `public/images/studio` and has a reduced-motion fallback.
- `data/work.ts` contains project copy for both languages. `data/screens.ts` references product images and `data/projects.js` contains the store links.
- `data/policies.ts` lists documents. Update both language versions in the relevant page and keep section IDs aligned so shared links survive language changes.
- Printed product links live on `go.bysaether.com`. The old `/fotobok` test-book redirect is retired. The actual `/photobook` page and its Norwegian counterpart remain available.
- `app/sitemap.ts` lists indexable routes. Private Ferne invitations and the ReciGrab review demo stay out of the sitemap. Keep private tokens out of logs, analytics and test fixtures.
- The design review is in [docs/design-review.md](docs/design-review.md).

## Contact and reviewer tools

`POST /api/contact` accepts JSON with `name`, `email`, `message` and `kind` (`project` or `support`). Destinations live in `constants/Constants.ts`. Project inquiries go to William and product questions go to support. The form shows an email fallback on errors.

The Meta reviewer page at `/recigrab/oembed-demo` accepts a public Instagram, Facebook or Threads link. Its server endpoint, `/api/recigrab/oembed`, requires configured Meta credentials and the appropriate app access. On success the demo displays a sandboxed preview and metadata. A fallback preview alone does not verify API access.

## License

Copyright © BySaether. All rights reserved.

## Printed product links

Cloudflare serves a dedicated Worker on `go.bysaether.com`. Each printed path in `product-links/worker.mjs` has its own destination. Until other products have their own pages, all four point to the current photo book announcement. The first preferred language selects Norwegian or English. Queries are discarded. Keep the paths stable and change only the destination when a product moves.

Run `node --test product-links/worker.test.mjs` and `wrangler deploy --config product-links/wrangler.jsonc --dry-run --no-autoconfig`. The Worker is independent of Vercel. For an authorized release repeat the Wrangler command without `--dry-run` and check both languages, the final page and an unknown path before printing.
