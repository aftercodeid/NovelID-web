# Content Assumptions Checklist

Every legal/informational page in this site was drafted from the current
`novelid-mobile` implementation plus reasonable starting assumptions —
not reviewed legal advice. This file mirrors every inline
`<!-- ASSUMPTION: ... -->` comment (stripped from built HTML by
`stripHtmlComments` in `astro.config.mjs`) under `src/content/pages/`.
Review every row before relying on this site for an actual app-store
submission.

## Home

- `src/content/pages/id/home.md`, `src/content/pages/en/home.md`: no official Google Play / App Store links yet; add them once the app is live.

## Privacy Policy

- `src/content/pages/id/privacy.md`, `src/content/pages/en/privacy.md`:
  1. Confirms Firebase Crashlytics and screen-name-only Firebase Analytics (matching `novelid-mobile`), and states no third-party advertising SDK is in use; update immediately if an ad SDK (e.g. AdMob) or additional analytics SDK is added.

## Terms of Service

- `src/content/pages/id/terms.md`, `src/content/pages/en/terms.md`:
  1. Content-sourcing clause is kept general; update to reflect NovelID's exact licensing/sourcing model (partner authors/publishers, public aggregation, or self-hosted catalog).
  2. The 13-year-old age floor is a common baseline (COPPA-adjacent app-store convention); confirm whether a different age floor (e.g. 17+) is required for the catalog.
  3. Indonesian governing-law jurisdiction was chosen based on the app name and primary audience; confirm if this needs to change.

## DMCA Policy

- `src/content/pages/id/dmca.md`, `src/content/pages/en/dmca.md`:
  1. The counter-notice process follows the US DMCA framework (17 U.S.C. §512), while the Terms designate Indonesian jurisdiction and no DMCA agent is registered with the U.S. Copyright Office (required for US safe-harbor protection). Confirm with legal counsel whether to keep this or adapt it to Indonesia's UU Hak Cipta mechanism.
  2. "Within a reasonable time" has no defined SLA; adjust if the team sets a specific response-time target.

## Delete Account

- `src/content/pages/id/delete-account.md`, `src/content/pages/en/delete-account.md`:
  1. In-app deletion path (`Profile → Account → Delete account` / `Profil → Akun → Hapus akun`) matches `novelid-mobile` (`ProfileScreen.kt` and `AccountScreen.kt`). Update if the navigation changes.

## Support / Contact

- `src/content/pages/id/support.md`, `src/content/pages/en/support.md`:
  1. No official response-time SLA exists yet; adjust the "2–3 business days" estimate once an official target is set.
