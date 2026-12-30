/**
 * Public Gravitas logo files already used by the site (navbar, footer, favicon).
 * The React lockup lives in `@/components/brand/logo`. These standalone paths
 * are the masters for the explainer video pipeline and any other non-React use.
 *
 * Do not redraw or replace these files unless the production vector master changes.
 */
export const brandAssets = {
  emblem: "/brand/gravitas-emblem.svg",
  emblemMono: "/brand/gravitas-emblem-mono.svg",
  emblemPng: "/brand/gravitas-emblem-2048.png",
  logoLight: "/brand/gravitas-logo-light.svg",
  logoDark: "/brand/gravitas-logo-dark.svg",
  logoLightPng: "/brand/gravitas-logo-light-4096.png",
  logoDarkPng: "/brand/gravitas-logo-dark-4096.png",
  appIcon: "/brand/app-icon.svg",
  favicon: "/brand/favicon.svg",
} as const;

/** Default lockup for dark explainer frames: silver emblem + wordmark. */
export const explainerVideoLogo = {
  emblem: brandAssets.emblem,
  lockup: brandAssets.logoLight,
  lockupPng: brandAssets.logoLightPng,
} as const;
