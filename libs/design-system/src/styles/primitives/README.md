# Primitives

Raw values: the scales everything else picks from. A name here says what a value is, never where it is used: `$spacing-16`, not `$panel-padding`.

| File             | What it holds                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `_color.scss`    | Every colour value of ours once, by appearance and lightness, such as `$green-38`            |
| `_palette.scss`  | The colour tones from 0 (black) to 100 (white), one list for each colour, such as `$primary` |
| `_spacing.scss`  | Spacing steps in px, such as `$spacing-8` and `$spacing-16`                                  |
| `_corner.scss`   | Corner sizes, such as `$corner-8`, and `$corner-full` for round shapes                       |
| `_typeface.scss` | The two font stacks: Literata for big titles, the computer's font for everything else        |
| `_weight.scss`   | The two font weights, `$regular` and `$semi-bold`                                            |

## Rules

- **Only Sass variables.** No mixins, no CSS, and no imports from other folders.
- **One value for light and dark.** If it differs between them, it has a meaning, so it goes in `variables/`.
- **Write each colour value once,** in `_color.scss`. The number is the lightness, from 0 for black to 100 for white. The tones in `_palette.scss` are separate: they are made for Material, and no role uses them.
- **Keep every tone of the palette.** If one is missing, `mat.theme` gives no error and uses Material's violet palette instead.
- **Say in a comment what a step is usually for,** such as "Inside buttons, fields and rows". That helps people pick one without putting the use in the name.

## Using them

Spacing and corners are used directly, also by other projects: `lh.$spacing-16`. The raw colours are only for `variables/` and `theme/material/_colors.scss`, and the palette is only for the theme. Everywhere else, use a colour role, never a raw colour or a tone: `color.$primary` in the files of `styles/`, `lh.$color-primary` outside.
