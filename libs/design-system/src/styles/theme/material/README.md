# Material theme

Everything that changes Angular Material. We style it only through its own settings, called tokens, and never through its markup, which can change in any release.

| Place             | What it holds                                                                          |
| ----------------- | -------------------------------------------------------------------------------------- |
| `_index.scss`     | Puts the theme and the components together, in that order                              |
| `_theme.scss`     | Calls `mat.theme`, then sets our colours, text styles, corners, shadows and focus ring |
| `_colors.scss`    | Our value for each of Material's colour roles                                          |
| `_corners.scss`   | Which of our corners each of Material's sizes gets                                     |
| `_shadows.scss`   | Which of our shadows each of Material's levels gets                                    |
| `_states.scss`    | Hands Material our strength of hover and pressed, and turns its focus wash off         |
| `_overrides.scss` | A wrapper around `mat.theme-overrides` that checks the names                           |
| `components/`     | One file for each component our design changes                                         |

## From general to specific

1. `mat.theme`, in `_theme.scss`, sets every variable from our palette, with density 0.
2. The wrapper, also in `_theme.scss`, replaces colours, text styles, corners, shadows and the strength of hover and pressed with our exact values.
3. The files in `components/` change single components.

Change something as early in this list as you can. If all corners are wrong, that is step 2, not twenty files in step 3.

## No folders for configuration or tokens

`_theme.scss` only puts things together. Each group of settings is a map for the wrapper, in a file of its own:

- Colours, corners, shadows and states are here, because they only give our values to Material's names.
- The palette in `primitives/` is five plain lists, not settings for the wrapper. `mat.theme` wants one map, with primary at the top and the others inside it. `_theme.scss` makes it, because that shape is Material's:

    ```scss
    $palette: map.merge(
        palette.$primary,
        (
            secondary: palette.$secondary,
            neutral: palette.$neutral,
            neutral-variant: palette.$neutral-variant,
            error: palette.$error
        )
    );
    ```

- Don't write the colour roles as `--mat-sys-*` on `:root`: Stylelint reports it, and `:root` matches nothing in styles inside the word card's shadow root.
- The text styles in `variables/` set all 15 styles in full, so `mat.theme` gets no `typography`.

## Why the wrapper

`mat.theme-overrides` ignores a name it doesn't know, without an error, so a typo looks as if the setting did nothing. The wrapper, `overrides.theme-overrides`, takes the same map and stops the build instead. Always use the wrapper.

It compares with the names in `mat.define-theme()`, because Material has no public list of them.

## Rules

- **Never style `.mat-*` classes or set `--mat-*` variables by hand.** Stylelint reports both. To read one of `--mat-sys-*`, use its Sass variable, such as `color.$primary`.
- **Density stays at 0.** Set heights in the file of the component.
- **If Material has no token for something,** first ask if the difference matters. We accept some, listed on the Start here page in Storybook.

## After a Material update

1. Build. A renamed token stops it.
2. Compare the stories, in light and in dark.
3. Check if a new token can replace one of our own classes.
