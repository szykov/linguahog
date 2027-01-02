# Styles

All Sass of the design system: our values, and the Angular Material theme built from them. What each folder may import is under "Who imports what".

| Folder        | What goes there                                           | Example                                  |
| ------------- | --------------------------------------------------------- | ---------------------------------------- |
| `primitives/` | Raw values, named after what they are                     | `$spacing-16`, the tones of the palette  |
| `variables/`  | Values with a meaning, named after what they are for      | The colour role `primary`, `$shadow-low` |
| `core/`       | What a page needs before any component                    | The Literata font, a reset               |
| `theme/`      | The Material theme, component changes and our own classes | `brand-theme`, `lh-text--body-large`     |

## Who imports what

```
primitives  →  variables  →  theme/material, theme/custom  →  theme/_index.scss  →  _index.scss
                             core  ───────────────────────────↗
```

An arrow means "is used by". Imports never go the other way, because Sass stops on a circle.

| Folder or file      | May import                                                                                                       | Never                      |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `primitives/`       | Nothing of ours                                                                                                  | Anything else here         |
| `variables/`        | `primitives/`                                                                                                    | `core/`, `theme/`          |
| `core/`             | Nothing of ours                                                                                                  | Anything else here         |
| `theme/material/`   | `primitives/`, `variables/`, `@angular/material`                                                                 | `core/`, `theme/custom/`   |
| `theme/custom/`     | `primitives/`, `variables/`                                                                                      | `core/`, `theme/material/` |
| `theme/_index.scss` | `theme/material/`, `theme/custom/`, `theme/_variables-check.scss`, `variables/`, `core/fonts/` for `brand-theme` |                            |
| `_index.scss`       | `theme/`, and nothing else: it loads Angular Material                                                            |                            |

- **Import the file you need** with a relative path, such as `@use '../../../primitives/corner';`. Inside `styles/`, never import `_index.scss`: that makes a circle.
- **Files in one folder don't import each other,** except an `_index.scss`, which collects them, and `_theme.scss`, which puts the files beside it together. In `variables/`, `_color.scss` also imports `_state.scss`, and `_focus.scss` imports `_color.scss`.
- **Colours in component files come from `variables/_color.scss`,** such as `color.$primary` or `color.$disabled-text`. Never from `theme/material/_colors.scss`: a fixed value doesn't follow later changes to the theme.
- **Stories import `styles/`,** never the other way round. Other projects import only what `package.json` exports.

## Using it from another project

The two themes come from `styles`, as `lh`. Everything else is a file of its own:

```scss
@use '@linguahog/design-system/color';
@use '@linguahog/design-system/spacing';

.panel {
    padding: spacing.$spacing-16;
    color: color.$on-surface;
}
```

When another project needs one more file, add it to `exports` in `package.json`. Don't export what only the theme uses, such as the raw colours, the palette, the values of the colour roles and the fonts. Our own stories import those files directly.

## No CSS outside a mixin

Importing these files must not write any CSS. The word card lives in a shadow root on other people's pages, and in styles inside a shadow root, `html` and `:root` match nothing. So each file offers a mixin, and the project decides where to include it:

```scss
// Wrong: written once, for the whole page
html {
    color-scheme: light dark;
}

// Right: works on `html` and on `:host`
@mixin my-styles {
    color-scheme: light dark;
}
```

## Where does a new value go?

1. Material already has a variable for it, such as `--mat-sys-primary`: use its Sass variable, `color.$primary`. If it isn't in `variables/_color.scss` or `variables/_typescale.scss` yet, add that one line.
2. It is a colour that Material has no role for: `variables/_color.scss`, below Material's.
3. It has a meaning, or differs between light and dark: `variables/`.
4. It is a plain step on a scale: `primitives/`.
5. Only one component needs it: keep it in that component's file.
