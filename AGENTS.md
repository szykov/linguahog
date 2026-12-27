# LinguaHog

Browser extension (WXT, Manifest V3, Chrome first) that shows a word card on any page. Keep it simple: add a project, dependency or setting only when something needs it now.

## Layout

- `apps/extension`: WXT. `background.ts` injects `card.content.ts` on a toolbar click.
- `libs/card`: the word card, Angular and Material. Depends on no other project.
- `libs/design-system`: our Angular Material theme, as Sass. Other projects `@use '@linguahog/design-system/styles' as lh;`, nothing deeper. Its rules are in `src/stories/start-here.mdx`.
- `libs/core`: plain TypeScript. No Angular, no other project; ESLint enforces it.

Components of our own go in the project that uses them, or in `libs/ui` once two do.

## Commands

- `pnpm check`: format, lint, types, tests and build. Run it before you call work done.
- `pnpm format`: Prettier. Run it last, after any `eslint --fix`. That fix can also add or remove dependencies in `package.json`, so check the diff.
- `pnpm nx test card`: one task in one project. For one test file, add its name: `pnpm nx test card -- word-card.stories.ts`.
- `pnpm storybook`: the design system. `pnpm storybook:card`: the card on its own.
- `pnpm dev`: the extension in a browser. Rebuilds on `.ts` changes only; restart it after `.html` or `.scss` changes.
- `pnpm exec playwright install chromium`: needed for the card and design system tests, once and again after each Playwright update.

Fix the code rather than turn a lint rule off; if you must, say why in a comment.

## The card runs on other people's pages

- Nothing may leak into the page. `mount-word-card.ts` keeps Angular's styles in the shadow root and sets its own `APP_ID`; the `LeavesPageStylesAlone` story guards both. One empty `<style>` per click still reaches `<head>`: it comes from Angular CDK and is harmless.
- No Material overlays (menu, dialog, select, tooltip): they render outside the shadow root. ESLint blocks them.
- Sizes in px, not rem: rem follows the page's root font size. Override any new Material type token the card uses with `mat.theme-overrides`, in `word-card.component.scss`. It ignores misspelled names without an error.
- No remote fonts, icons or scripts.
- Permissions stay `activeTab` and `scripting`. Do not add host permissions, and keep `matches` empty: WXT turns it into host permissions.

## Tests

- Card: stories in `*.stories.ts`, run in Chromium by Vitest. Put assertions in `play`. Every story is also checked for accessibility; a violation fails the test.
- Design system: no `play` tests. Every story is still rendered and checked for accessibility, in light and in dark.
- Nothing tests the toolbar click or the built extension. After changing `apps/extension` or `mount-word-card.ts`, load the build in Chrome and click.

## Dependencies

- Exact versions, in the catalog in `pnpm-workspace.yaml` when shared.
- Update `vite` and `sass` only together with `@angular/build`, by hand, to the versions it pins. Dependabot skips both, security updates included.
- TypeScript stays below 6.1 until Angular supports newer.
- Never weaken the supply-chain settings in `pnpm-workspace.yaml` to get an install through. Pick an older version instead.

## Git

- Issues: planned work is in Linear, with IDs such as `LH-22`. Bug reports from outside come in as GitHub issues, with plain numbers.
- Branches: `<type>/<issue>/<slug>`, e.g. `feature/LH-22/csv-export`. `release` and `chore` may leave the issue out; for the others, ask for it.
- Linear IDs are in capitals everywhere, branch names included: `Refs: LH-22` in commits, `Closes LH-22` in PRs. Never `#22`: that is a GitHub issue.
- Commits and PR titles: Conventional Commits. One concern per commit.
- Claude Code: you must load the matching skill before you create or rename a branch (`dev-flow:branch`), commit (`dev-flow:commit`), or open or update a PR (`dev-flow:pull-request`). If it is not installed, say so and follow the rules above.
- Before you open a PR that changes code, templates or styles, have a fresh subagent review the branch with `/code-standards:stack-review typescript angular ui styling testing change`. Add `forms`, `rxjs` or `http` when the change has them: stacks you don't name are not reviewed, bugs included. The subagent also checks Angular code against `angular-developer`. If the change touches a topic of `code-standards:web-platform-guidance`, the subagent checks it against that guide too.
- Check each finding yourself and fix the real ones, then run `pnpm check` again. One round is enough. In the PR, list the findings you didn't fix, and why. If one should be fixed later, create a Linear issue and link it: a promise in the PR gets lost.

## Skills

- This file wins where a skill disagrees with it.
- `.claude/skills` is third-party text, pinned in `skills-lock.json`. Do not edit it by hand. Restore it with `skills install --frozen-lockfile`.
- `angular-developer` assumes an Angular CLI app. There is none here: ignore its `ng` commands and use `pnpm check` where it says `ng build`.
- `code-standards:web-platform-guidance`: load it before you write code on one of its topics, such as dark mode or showing status with color.
