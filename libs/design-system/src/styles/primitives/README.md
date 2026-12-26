# Primitives

Raw values: the scales everything else picks from. A name here says what a value is, never where it is used: `$spacing-16`, not `$panel-padding`.

| File             | What it holds                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `_palette.scss`  | The colour tones from 0 (black) to 100 (white), as the map `mat.theme` needs                                                            |
| `_spacing.scss`  | Spacing steps in px, such as `$spacing-8` and `$spacing-16`                                                                             |
| `_corner.scss`   | Corner sizes, such as `$corner-9`, and `$corner-full` for round shapes                                                                  |
| `_typeface.scss` | The two font stacks: Literata for big titles, the computer's font for everything else. And the two weights, `$regular` and `$semi-bold` |

## Rules

- **Only Sass variables.** No mixins, no CSS, and no imports from other folders.
- **One value for light and dark.** If it differs between them, it has a meaning, so it goes in `variables/`.
- **Keep every tone of the palette.** If one is missing, `mat.theme` gives no error and uses Material's violet palette instead.
- **Say in a comment what a step is usually for,** such as "Inside buttons, fields and rows". That helps people pick one without putting the use in the name.

## Using them

Spacing and corners are used directly, also by other projects: `lh.$spacing-16`. The palette is only for the theme. In components, use a colour role such as `var(--mat-sys-primary)`, never a tone.
