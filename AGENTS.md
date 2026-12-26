# LinguaHog

Browser extension (WXT, Manifest V3, Chrome first) that shows a word card on any page. Keep it simple: add a project, dependency or setting only when something needs it now.

## Layout

- `apps/extension`: WXT. `background.ts` injects `card.content.ts` on a toolbar click.
- `libs/card`: the word card, Angular and Material. Depends on no other project.
- `libs/design-system`: Angular Material styles and our own parts, as TypeScript and Sass. Other projects import `src/index.ts` and `@use '@linguahog/design-system/styles' as lh;`, nothing deeper. Its rules are in `src/docs/start-here.mdx`.
- `libs/core`: plain TypeScript. No Angular, no other project; ESLint enforces it.

Libraries are used as TypeScript source. They have no build step.

## Commands

- `pnpm check`: format, lint, types, tests and build. Run it before you call work done.
- `pnpm format`: Prettier. Run it last, after any `eslint --fix`. That fix can also add or remove dependencies in `package.json`, so check the diff.
- `pnpm nx test card`: one task in one project. All have `lint` and `typecheck`; all but `extension` have `test`; only `extension` has `build`.
- `pnpm storybook`: the design system, port 6007. `pnpm storybook:card`: the card on its own, port 6006.
- `pnpm dev`: the extension in a browser. Rebuilds on `.ts` changes only; restart it after `.html` or `.scss` changes.
- `pnpm exec playwright install chromium`: needed for the card and design system tests, once and again after each Playwright update.

## The card runs on other people's pages

- Nothing may leak into the page. `mount-word-card.ts` keeps Angular's styles in the shadow root and sets its own `APP_ID`; the `LeavesPageStylesAlone` story guards both. One empty `<style>` per click still reaches `<head>`: it comes from Angular CDK and is harmless.
- No Material overlays (menu, dialog, select, tooltip): they render outside the shadow root. ESLint blocks them.
- Sizes in px, not rem: rem follows the page's root font size. Override any new Material type token the card uses with `mat.theme-overrides`, in `word-card.component.scss`. It ignores misspelled names without an error.
- No remote fonts, icons or scripts.
- Permissions stay `activeTab` and `scripting`. Do not add host permissions, and keep `matches` empty: WXT turns it into host permissions.

## Tests

- Card: stories in `*.stories.ts`, run in Chromium by Vitest. Put assertions in `play`. Every story is also checked for accessibility; a violation fails the test.
- Design system: no tests of Material components. `play` tests are only for our theme and our own parts (`src/parts`). Tests of our tokens are in `*.spec.ts`, run in Node. Every story is still rendered and checked for accessibility, in light and in dark.
- Core: `*.spec.ts`, run in Node.
- Nothing tests the toolbar click or the built extension. After changing `apps/extension` or `mount-word-card.ts`, load the build in Chrome and click.

## Dependencies

- Exact versions only, at least 7 days old. Shared ones go in the catalog in `pnpm-workspace.yaml`.
- `vite` and `sass` must equal the versions `@angular/build` pins. Dependabot ignores both, security updates included, so update them by hand with Angular.
- TypeScript stays below 6.1 until Angular supports newer.
- Never weaken the supply-chain settings in `pnpm-workspace.yaml` to get an install through. Pick an older version instead.

## CI

- Pin every action to a full commit SHA with a version comment. Give each job only the permissions it needs.
- No `pull_request_target`, and no dependency or Nx cache.
- Dependabot does not update gitleaks. Raise its version and checksum in `ci.yml` by hand.

## Lint

- Shared rules are in the root `eslint.config.mjs` and `stylelint.config.mjs`, both built on `lint-suite`. ESLint rules for one project go in that project's own `eslint.config.mjs`, which extends the root one. Stylelint runs in `card` and `design-system`; it bans `.mat-*` selectors and setting `--mat-*` variables. Fix the code rather than turn a rule off; if you must, say why in a comment.

## Git

- Issues: planned work is in Linear, with IDs such as `LH-22`. Bug reports from outside come in as GitHub issues, with plain numbers.
- Branches: `<type>/<issue>/<slug>`, e.g. `feature/LH-22/csv-export`. Types: feature, bugfix, hotfix, release, chore. `release` and `chore` may leave the issue out; for the others, ask for it.
- Linear IDs are in capitals everywhere, branch names included: `Refs: LH-22` in commits, `Closes LH-22` in PRs. Never `#22`: that is a GitHub issue.
- Commits and PR titles: Conventional Commits. One concern per commit.
- Claude Code: you must load the matching skill before you create or rename a branch (`dev-flow:branch`), commit (`dev-flow:commit`), or open or update a PR (`dev-flow:pull-request`). If it is not installed, say so and follow the rules above.

## Skills

- `.claude/skills` is third-party text, pinned in `skills-lock.json`. Do not edit it by hand. Restore it with `skills install --frozen-lockfile`.
- `angular-developer` assumes an Angular CLI app. There is none here: ignore its `ng` commands and use `pnpm check` where it says `ng build`. This file wins where the two disagree.
- `code-standards:web-platform-guidance` (Claude Code plugin): load it, when installed, before work on rendering HTML strings, `postMessage` origins, dark mode, showing status with color, text truncation, copy buttons or enter/exit animations. For Angular itself use `angular-developer`. This file wins where they disagree.
