# NovelID Static Web

The small, bilingual (Indonesian/English) legal and app-store-info site
for the NovelID mobile app: Home, Privacy Policy, Terms of Service, DMCA
Policy, Delete Account, and Support/Contact. Styled directly from
NovelID's design system (`novelid-mobile`: Light, Sepia, Sage, and Dark
paper themes, Berry `#B02F63` / `#F27AA6` brand, Gold `#C98200` /
`#F2B84B` accent, Plus Jakarta Sans & Literata typography, and the
three-books-N logo mark). Pure static Astro output — no catalog, no CMS,
no API calls.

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

## App Links, Universal Links & Smart Store Fallback

Supports:
- Home CTA button ("Mulai Membaca" / "Start Reading") — single click: on Android uses `intent://open#Intent;scheme=novelid;package=com.aftercode.novelid;S.browser_fallback_url=...;end` (opens app directly if installed, or jumps straight to Google Play); on iOS attempts `novelid://open` with App Store fallback; on Desktop goes straight to Google Play.
- `https://novelid.app/n/<novelSlugOrId>` — opens a novel (`novelid://novel/<id>`)
- `https://novelid.app/c/<chapterId>` — opens a chapter (`novelid://chapter/<id>`)

IDs match `^[a-zA-Z0-9-]{1,128}$`; anything else under `/n` or `/c` is a 404.

| File | Role |
|---|---|
| `src/lib/appLinks.ts` | Centralized placeholder config (`androidPackage`, `customScheme`, `playStoreUrl`, `appStoreUrl`, `fallbackDelayMs`) |
| `vercel.json` | Rewrites `/n/:id` and `/c/:id` to `/share` (`Accept-Language` starting with `id`/`in`) or `/en/share`; sets `Content-Type: application/json` for `.well-known/*` and `noindex` + `no-cache` on app-link landings |
| `src/components/ShareLanding.astro` | Smart fallback landing: on Android attempts to open NovelID automatically, redirects to Google Play after 1.5s if not installed, and wires the button to `intent://...#Intent;scheme=novelid;package=com.aftercode.novelid;S.browser_fallback_url=...;end`; on iOS falls back to the placeholder App Store URL |
| `public/.well-known/assetlinks.json` | Android Digital Asset Links for `com.aftercode.novelid` and `com.aftercode.novelid.dev` (placeholder SHA-256 fingerprints) |
| `public/.well-known/apple-app-site-association` | iOS Universal Links (AASA) for `APPLE_TEAM_ID.com.aftercode.novelid` and `.dev` (placeholder Team ID) |

### Owner steps before launch

1. Replace the placeholder SHA-256 fingerprints in `public/.well-known/assetlinks.json`:
   - `00:...:01` → release upload key SHA-256 (`keytool -list -v -keystore <release keystore> -alias <alias>`)
   - `00:...:02` → Google Play App Signing key SHA-256 (Play Console › NovelID › App integrity › App signing)
   - `00:...:03` → debug key SHA-256 (`novelid-mobile/keystore/debug.jks`)
2. Replace `APPLE_TEAM_ID` in `public/.well-known/apple-app-site-association` and `id0000000000` in `src/lib/appLinks.ts` once the iOS app is registered in App Store Connect.
3. Add matching `<intent-filter android:autoVerify="true">` for `https://novelid.app` (`/n`, `/c`, `/open`) and `novelid://` in `novelid-mobile/androidApp/src/main/AndroidManifest.xml`.
4. In `novelid-mobile/env.properties`, set:
   ```properties
   TERMS_URL=https://novelid.app/terms
   PRIVACY_URL=https://novelid.app/privacy
   ```
5. Deploy to Vercel (`novelid.app` primary, `www.novelid.app` redirecting to it), then verify:
   ```sh
   curl -sI https://novelid.app/.well-known/assetlinks.json
   curl -sI https://novelid.app/.well-known/apple-app-site-association
   curl -sI https://novelid.app/open
   curl -sI https://novelid.app/n/sample-novel-1
   ```
6. Review `docs/content-assumptions.md` before submitting to Google Play and App Store.
