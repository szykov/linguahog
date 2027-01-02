# The word card

It runs on other people's pages.

- Nothing may leak into the page. `mount-word-card.ts` keeps Angular's styles in the shadow root and sets its own `APP_ID`; the `LeavesPageStylesAlone` story guards both. One empty `<style>` per click still reaches `<head>`: it comes from Angular CDK and is harmless.
- The page's CSS variables must not change the card. `provideCssVarNamespacing()` in `mount-word-card.ts` puts `linguahog_` before every variable in our styles, so in the browser `--mat-sys-primary` is `--linguahog_mat-sys-primary`. In Sass, change nothing: `lh.$color-primary` holds the normal name. To set or read one in TypeScript, use Angular's `CssVarNamespacer`. The `IgnoresPageVariables` story guards this.
- No Material overlays (menu, dialog, select, tooltip): they render outside the shadow root. ESLint blocks them.
- Sizes in px, not rem: rem follows the page's root font size. Text sizes come from `lh.plain-theme`. Check a new Material component for sizes in rem of its own.
- No remote fonts, icons or scripts.

## Tests

- Stories in `*.stories.ts`, run in Chromium by Vitest. Put assertions in `play`. Every story is also checked for accessibility; a violation fails the test.
- When the card gets a new Material component, add it to `AllPartsComponent` in `word-card.stories.ts`: the two leak tests use it.
- No test covers the built extension. After changing `mount-word-card.ts`, load the build in Chrome and click, or say in the PR that nobody did.
