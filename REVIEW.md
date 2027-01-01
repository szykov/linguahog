# Reviewing LinguaHog

## Start here

A review runs through `/code-standards:branch-review`, or `/code-standards:pr-review <number>` for an open pull request. This file is only one of their sources: a review from it alone misses the general rules, the guides and the scoring.

- **One of the two is already running,** or it started you as its agent: stay in it and go on with this file.
- **The user started another review command,** such as `/code-review`: stay in that one, and check everything below, and the rules it links to.
- **Anything else:** stop here and start one of the two with the Skill tool. Pass on what the user narrowed the review to.
- **You cannot start them,** because the plugin or the Skill tool is missing: check what you can reach, and open the report with `Not checked: the general rules, because branch-review is not available here.`

## Which rules apply

Look for bugs, and check the changed lines against these. When two disagree, the higher one wins:

1. **The rules of this repository:** [repo-rules](.claude/skills/repo-rules/SKILL.md), which says which of its files fit the change, and every `AGENTS.md` from the root down to the changed files. For `libs/design-system`, also [Start here](libs/design-system/src/stories/start-here.mdx). For any changed folder, its README and those of its parents. Cite a rule of `repo-rules` by its id, the others by path.
2. **The general rules, by stack:** the skill `code-standards:stack-review`. Off: `naming/document-shared-functions`, because an `@example` takes more than the one line we want for a comment.
3. **Angular's guidance:** the matching page of the skill in `.claude/skills/angular-developer`. Cite as `angular-guide/<page>`.
4. **Chrome's Modern Web Guidance:** only the topics in the table of the skill `code-standards:web-guides`.

## Limits

- Do not run lint, tests or builds: CI runs `pnpm check`.
- Skip `skills-lock.json`, `pnpm-lock.yaml` and `.claude/skills`: generated files and third-party text. Only `repo-rules` in there is ours, so review that. Take versions from the lock file all the same.
