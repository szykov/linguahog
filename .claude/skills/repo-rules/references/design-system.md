# The design system

## repo/accepted-design

Do not report a difference that the design system has already accepted.

- **Look for:** a finding about one of the exact differences that rule 6 of [Start here](../../../../libs/design-system/src/stories/start-here.mdx) accepts, or about markup and styles that repeat between story files.
- **Rule:** drop it. Material has no setting for the first, and the second is on purpose: a story can be read and copied without looking at others.
- **Exceptions:** the change makes the difference bigger, or brings it to a component the list doesn't name. Any other problem with a listed component, such as a missing accessible name, is still a finding.

## repo/theme-values-from-sass

- **Look for:** `var(--mat-sys-…)` or `var(--lh-…)` in a `.scss` file, also in a map, a mixin argument or `color-mix()`.
- **Rule:** use the Sass variable: `color.$primary` or `typescale.$body-large-size` inside `libs/design-system/src/styles`, `lh.$color-primary` elsewhere. A typo in `var(…)` builds without an error and shows the wrong colour. Nothing sets `--lh-*`.
- **Exceptions:** `_color.scss` and `_typescale.scss` in `libs/design-system/src/styles/variables`, which hold the variables. `style="…"` in a template, which Sass can't reach.
