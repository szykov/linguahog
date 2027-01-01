# Reviewing LinguaHog

## Start here

A review runs through `/code-standards:branch-review`, or `/code-standards:pr-review <number>` for an open pull request. This file is only one of their sources: a review from it alone misses the general rules, the guides and the scoring.

- **One of the two is already running,** or it started you as its agent: stay in it and go on with this file.
- **The user started another review command,** such as `/code-review`: stay in that one, and check everything below.
- **Anything else:** stop here and start one of the two with the Skill tool. Pass on what the user narrowed the review to.
- **You cannot start them,** because the plugin or the Skill tool is missing: check what you can reach, and open the report with `Not checked: the general rules, because branch-review is not available here.`

## Which rules apply

Look for bugs, and check the changed lines against these. When two disagree, the higher one wins:

1. **The rules of this repository:** the list below, and every `AGENTS.md` from the root down to the changed files. For `libs/design-system`, also [Start here](libs/design-system/src/stories/start-here.mdx). For any changed folder, its README and those of its parents. Cite them by path.
2. **The general rules, by stack:** the skill `code-standards:stack-review`.
3. **Angular's guidance:** the matching page of the skill in `.claude/skills/angular-developer`. Cite as `angular-guide/<page>`.
4. **Chrome's Modern Web Guidance:** only the topics in the table of the skill `code-standards:web-guides`.

## Rules only this repository has

### repo/accepted-design

Do not report a difference that the design system has already accepted.

- **Look for:** a finding about one of the exact differences that rule 6 of [Start here](libs/design-system/src/stories/start-here.mdx) accepts, or about markup and styles that repeat between story files.
- **Rule:** drop it. Material has no setting for the first, and the second is on purpose: a story can be read and copied without looking at others.
- **Exceptions:** the change makes the difference bigger, or brings it to a component the list doesn't name. Any other problem with a listed component, such as a missing accessible name, is still a finding.

### repo/fixed-values-in-capitals

- **Look for:** a fixed value at the top of a `.ts` file, such as a number, a text or a list, in camelCase.
- **Rule:** write it in UPPER_CASE: `FULL_LOAD`, not `fullLoad`.
- **Exceptions:** functions, Angular providers and other configuration objects, and everything in `*.stories.ts`.

### repo/comments

- **Look for:** a new or changed comment that takes two or more lines, repeats what the code shows, such as its numbers, or is of the wrong kind (`/** */`, `///`, `//`).
- **Rule:** "Comments" in [AGENTS.md](AGENTS.md). Suggest the shorter text in the finding.
- **Exceptions:** a reason that doesn't fit on one line without losing something a reader needs. Comments the change doesn't touch.

## Limits

- Do not run lint, tests or builds: CI runs `pnpm check`.
- Skip `.claude/skills`, `skills-lock.json` and `pnpm-lock.yaml`: third-party text and generated files. Take versions from the lock file all the same.
