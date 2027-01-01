# Variables

Values with a meaning. A name here says what a value is for, so its value can change without renaming it everywhere.

| File              | What it holds                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `_color.scss`     | Material's colour roles with our values, and how strong hover and pressed are                                                              |
| `_system.scss`    | Material's system variables, `--mat-sys-*`, as Sass variables, such as `$color-primary` and `$text-body-large-size`                        |
| `_extended.scss`  | Our own colours, for what Material has no role for, such as `$color-gold` and `$color-disabled-text`                                       |
| `_typescale.scss` | Material's 15 text styles with our values, and the two sets made from them                                                                 |
| `_shadow.scss`    | Shadows by height: `$shadow-low` for panels, `$shadow-middle` for menus and elevated buttons, `$shadow-high` for the word card and dialogs |
| `_height.scss`    | Heights of controls and rows, such as `$height-button`                                                                                     |
| `_focus.scss`     | Width and colour of the focus ring                                                                                                         |
| `_icon.scss`      | Icon sizes for Material's size tokens: `$icon-chip`, `$icon-text` and `$icon-alone`                                                        |
| `_motion.scss`    | Durations, and a mixin that turns animations off for people who don't want them                                                            |

## Colours

Every colour is a pair, light first, then dark. The values come from `primitives/_color.scss`. The browser picks one by `color-scheme`:

```scss
primary: light-dark($green-38, $green-85);
```

- **Material's roles** reach components as `$color-primary` in `_system.scss`, which holds `var(--mat-sys-primary)`.
- **Our own colours,** which Material has no role for, are in `_extended.scss`: `$color-disabled-text` holds the pair itself. They need no CSS variable, because both themes have the same value. Add one only if no role fits.
- **Check the contrast yourself** when you change a value, in light and in dark. Material doesn't do it for values we set.
- **The roles are values of their own,** not tones of the palette. Changing a tone in `primitives/_palette.scss` doesn't change them.

## Material's variables as Sass variables

A typo in `var(--mat-sys-…)` builds without an error and shows the wrong colour. A typo in a Sass variable stops the build. So stylesheets never write `var(--mat-sys-…)`, and Stylelint reports it where they do.

- **The list has only what is used.** To use another colour or text value, add a line to `_system.scss`.
- **Name it after its CSS variable:** `$color-` or `$text-`, then the name without `--mat-sys-`. `theme/_system-check.scss` stops the build if the two differ, or if the theme has no such variable.
- **In a template,** `style="…"` keeps `var(--mat-sys-…)`, because Sass can't reach it. Our own colours can't be used there: give the element a class.

## Text styles

Each style is written once, in px, with a mark on the big titles. Two sets are made from that list:

- **`$brand-text-styles`,** for pages: rem, and Literata for big titles.
- **`$plain-text-styles`,** for the word card: px, because rem would follow the font size of the page the card is on, and the computer's font everywhere.

Each style sets all six of Material's variables, because Material doesn't build the combined one from the others.

## Rules

- May import from `primitives/` and `_system.scss`, never from `core/` or `theme/`. `_extended.scss` also imports `_color.scss`, for the strength of hover and pressed.
- Don't add a file that only forwards a primitive.
- Mixins are fine if they only help to use the values, such as `motion` in `_motion.scss` and `text` in `_typescale.scss`.
