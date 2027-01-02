# NovelID Static Web

The small, bilingual (Indonesian/English) legal and app-store-info site
for the NovelID mobile app: Home, Privacy Policy, Terms of Service, DMCA
Policy, Delete Account, and Support/Contact. Styled directly from
NovelID's design system (`novelid-mobile`: warm cream paper Light theme +
warm charcoal Dark theme, Berry `#B02F63` / `#F27AA6` brand, Gold
`#C98200` / `#F2B84B` accent, Plus Jakarta Sans & Literata typography,
and the three-books-N logo mark). Pure static Astro output — no catalog,
no CMS, no API calls.

## Develop

```bash
npm install
npm run dev
```

## Build and verify

```bash
npm run build
npm run check-links
```

`check-links` walks the built `dist/` output and fails if any internal
link points at a page that doesn't exist (see `scripts/check-links.mjs`).

## Content

Page copy lives as Markdown in `src/content/pages/<locale>/<slug>.md`
(the `pages` content collection, `src/content.config.ts`). Every
non-obvious drafting assumption in that copy is flagged inline with an
`<!-- ASSUMPTION: ... -->` comment — stripped from the built HTML by the
`stripHtmlComments` remark plugin in `astro.config.mjs`, and mirrored in
full at `docs/content-assumptions.md`. Review that checklist before
relying on this site's drafted legal text for an actual app-store
submission.

Indonesian (`id`) is the default locale at the root (`/`, `/privacy`, …);
English (`en`) is `/en`-prefixed.

## Share links and app links

Ready for `https://novelid.app/n/<novelSlugOrId>` (opens a novel) and
`https://novelid.app/c/<chapterId>` (opens a chapter). IDs match
`^[a-zA-Z0-9-]{1,128}$`; anything else under `/n` or `/c` is a 404.

| File | Role |
|---|---|
| `vercel.json` | rewrites `/n/:id` and `/c/:id` to `/share` (`Accept-Language` starting with `id`) or `/en/share` (everyone else); `noindex` + `no-cache` on those paths; `/share` and `/en/share` redirect home; `/help` → `/support` |
| `src/components/ShareLanding.astro` | the landing page: on Android an "Open in NovelID" button (`novelid://novel/<id>` or `novelid://chapter/<id>`) with a 1.5 s fallback message; Google Play for everyone |
| `public/.well-known/assetlinks.json` | Android App Links for `com.aftercode.novelid` (and `.dev`) |

### Owner steps before launch

1. Replace the placeholders in `public/.well-known/assetlinks.json`:
   - `UPLOAD_KEY_SHA256`: `keytool -list -v -keystore <release keystore> -alias <alias>` → `SHA256:` line;
   - `PLAY_APP_SIGNING_KEY_SHA256`: Play Console › NovelID › Test and release › App integrity › App signing › "App signing key certificate" › SHA-256;
   - `DEBUG_KEY_SHA256`: SHA-256 of `novelid-mobile/keystore/debug.jks`.
2. In `novelid-mobile/env.properties`, set:
   ```properties
   TERMS_URL=https://novelid.app/terms
   PRIVACY_URL=https://novelid.app/privacy
   ```
3. Vercel › Settings › Domains: `novelid.app` primary, `www.novelid.app` redirecting to it.
4. Review `docs/content-assumptions.md` before submitting to Google Play and App Store.
