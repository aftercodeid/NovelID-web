/**
 * Placeholder configuration for NovelID App Links, Universal Links, and store redirects.
 * Update these values once the Google Play and App Store listings are published.
 */
export const APP_LINKS = {
  /** Production Android applicationId (from novelid-mobile/androidApp/build.gradle.kts). */
  androidPackage: "com.aftercode.novelid",
  /** Custom URL scheme handled by the mobile app. */
  customScheme: "novelid",
  /** Placeholder Google Play URL (already matches com.aftercode.novelid). */
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.aftercode.novelid",
  /** Placeholder Apple App Store URL — replace id0000000000 with the real numeric App ID. */
  appStoreUrl: "https://apps.apple.com/app/id0000000000",
  /** Wait time before falling back to the store if the app does not take over. */
  fallbackDelayMs: 1500,
} as const;
