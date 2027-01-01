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

| Folder or file      | May import                                                                                                    | Never                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `primitives/`       | Nothing of ours                                                                                               | Anything else here         |
| `variables/`        | `primitives/`                                                                                                 | `core/`, `theme/`          |
| `core/`             | Nothing of ours                                                                                               | Anything else here         |
| `theme/material/`   | `primitives/`, `variables/`, `@angular/material`                                                              | `core/`, `theme/custom/`   |
| `theme/custom/`     | `primitives/`, `variables/`                                                                                   | `core/`, `theme/material/` |
| `theme/_index.scss` | `theme/material/`, `theme/custom/`, `theme/_system-check.scss`, `variables/`, `core/fonts/` for `brand-theme` |                            |
| `_index.scss`       | Forwards what other projects may use                                                                          |                            |

- **Import the file you need** with a relative path, such as `@use '../../../primitives/corner';`. Inside `styles/`, never import `_index.scss`: that makes a circle.
- **Files in one folder don't import each other,** except an `_index.scss`, which collects them, and `_theme.scss`, which puts the files beside it together. Any file in `variables/` may import `_system.scss`, and `_extended.scss` imports `_color.scss`.
- **Colours in component files come from `variables/_system.scss`,** such as `system.$color-primary`, or from `variables/_extended.scss` if Material has no role for it, such as `extended.$color-disabled-text`. Never from `$color-roles` in `variables/_color.scss`: a fixed value doesn't follow later changes to the theme. The strength of a wash is a number, not a colour, so it may be imported from that file.
- **Stories import `styles/`,** never the other way round. Other projects import only the package, `@linguahog/design-system/styles`.

## Using it from another project

`_index.scss` is the only file other projects import. It forwards what they may use:

```scss
@use '@linguahog/design-system/styles' as lh;

.panel {
    padding: lh.$spacing-16;
    color: lh.$color-on-surface;
}
```

When you add a file that others need, forward it there. Don't forward what only the theme uses, such as the raw colours, the palette, the map `$color-roles` and the fonts. Our own stories import those files directly.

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

1. Material already has a variable for it, such as `--mat-sys-primary`: use its Sass variable, `$color-primary`. If it isn't in `variables/_system.scss` yet, add that one line.
2. It is a colour that Material has no role for: `variables/_extended.scss`.
3. It has a meaning, or differs between light and dark: `variables/`.
4. It is a plain step on a scale: `primitives/`.
5. Only one component needs it: keep it in that component's file.
