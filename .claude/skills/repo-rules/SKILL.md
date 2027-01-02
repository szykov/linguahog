---
name: repo-rules
description: 'The review rules that only LinguaHog has: what we write our own way in comments, TypeScript, folders, end-to-end tests and the design system. A source for code reviews, which REVIEW.md links to. Also use it when the user asks what an id such as `repo/comments` means, or wants to add or change a rule for reviews. To review changes, start code-standards:branch-review instead.'
---

# LinguaHog's own rules

These rules come on top of the general ones in `code-standards:stack-review`, and win over them. This skill only holds rules: it doesn't find the change or write a report.

**Reviewing, and no review skill sent you here?** Go to "Start here" in [REVIEW.md](../../../REVIEW.md) first. These rules alone are not a review.

## Which file to read

| File                                            | Read it when the change has                                                           |
| ----------------------------------------------- | ------------------------------------------------------------------------------------- |
| [change.md](references/change.md)               | anything                                                                              |
| [typescript.md](references/typescript.md)       | `.ts` files                                                                           |
| [testing.md](references/testing.md)             | end-to-end tests, a Playwright config, or `data-qa`                                   |
| [design-system.md](references/design-system.md) | files in `libs/design-system`, stories, `.scss` files, or anything that uses Material |

When the user narrows the review to some stacks, read `typescript.md` only for `typescript`, and `testing.md` only for `testing` or `ui`. The other two still count.

## How to apply them

- Check each rule against every changed file, its **Exceptions** first. Cite it by its id, such as `repo/comments`.
- **Old code is no excuse.** The repository is young, so what the first files do is not yet a habit. Apply the rules of `stack-review` that say `unless the repository has another habit` too.

## Add or change a rule

1. A rule that fits any TypeScript or Angular repository goes in `stack-review`, in the `code-standards` plugin. One that a linter can check goes in the lint config. Only the rest goes here.
2. Put it in the file that loads for every change it is about. A rule on comments in `typescript.md` would miss a change with only SCSS.
3. Give it **Look for**, **Rule** and **Exceptions**. To change a general rule, use the id of that rule. What you leave out stays as it was, so name each exception that no longer counts. For a new one, use `repo/<name>`.
4. Never rename an id: pull requests mention them.
