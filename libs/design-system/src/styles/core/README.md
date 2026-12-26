# Core

What a page needs before any component: its fonts, and the same starting point in every browser. Nothing here is about how a component looks.

| Place         | What it holds                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------ |
| `fonts/`      | Our font files, and the mixins that load them                                                          |
| `_reset.scss` | A mixin `reset` with `modern-normalize`. Add it, and the dependency, with the first page that needs it |

## Only for pages

The word card uses none of this. It must not load fonts on other people's pages, and `all: initial` already keeps the styles of the page out.

## The reset

`modern-normalize` evens out what browsers do differently, such as the margin of `body`, `box-sizing` and the font in form fields.

- **Include it once, before the theme.** It sets a font on `html`, and ours must win.
- **Keep it in a mixin.** Importing its CSS at the top of a file would write it for everyone who imports the design system, the word card included.
- **Heading margins don't go here.** The text styles in `theme/custom/` remove them, for pages and for the word card.

## Rules

- Only mixins, no CSS outside them.
- No classes and no component styles: those go in `theme/`.
