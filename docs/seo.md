# SEO — arreywaah.com

Next.js 16 App Router, static pages, creative agency / production studio (Mumbai).

## How it works

| Concern | Where |
| --- | --- |
| Site name, URL, description, socials | `lib/data.ts` (`company`, `socials`, `founder`) |
| Default title/template, canonical, OG/Twitter, JSON-LD (Organization + WebSite) | `app/layout.tsx` |
| Per-page title + description | `export const metadata` in each `app/*/page.tsx` |
| Sitemap | `app/sitemap.ts` (add new public routes to `paths`) |
| robots.txt | `app/robots.ts` (`/api/` disallowed) |
| Index guard | `indexable` in `lib/data.ts` |

Canonical `"./"` in the layout resolves per route (verified: `/services` → `https://arreywaah.com/services`).

**Index guard:** on Vercel only `VERCEL_ENV=production` is indexable; previews get `noindex` + `Disallow: /`.
Off Vercel, any production build is indexable. If staging is hosted elsewhere, protect it with auth.

## Verify locally

```sh
npm run build && npx next start -p 3917
curl -s localhost:3917/services | grep -E 'canonical|og:|description'
curl -s localhost:3917/robots.txt localhost:3917/sitemap.xml
```

Paste the home page into https://validator.schema.org/ to check JSON-LD.

## Needs business info (not added, nothing invented)

- Street address + phone → would enable `LocalBusiness` schema and Google Business Profile. Only map coordinates are known.
- Public email for `contactPoint`.
- Video upload dates → needed before `VideoObject` schema on `/our-work`.

## Owner actions after launch

1. Verify `arreywaah.com` in Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml`.
2. Create/claim Google Business Profile with the same name, address, phone as the site.
3. Keep social profiles named "Arrey Waah Entertainment" consistently.
4. Ask clients (Zee, Shemaroo, FRND App, …) for credit links / testimonials; add real case studies to `/our-work`.
