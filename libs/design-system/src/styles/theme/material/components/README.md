# Material components

One file for each Material component that our design changes, named after it: `_button.scss`, `_form-field.scss`. If a component looks right with the theme alone, it gets no file.

`_index.scss` includes the mixin of every file here, and both themes include that. Components the word card may not use are only in `brand-theme`, and `_divider.scss` is only in `plain-theme`.

## What a file looks like

One small mixin per variant, then `styles`, which sets the defaults and holds the classes. Shortened from `_button.scss`:

```scss
@use '@angular/material' as mat;

@mixin -outlined {
    @include mat.button-overrides(
        (
            outlined-outline-color: var(--mat-sys-primary)
        )
    );
}

@mixin -danger {
    @include mat.button-overrides(
        (
            filled-container-color: var(--mat-sys-error),
            filled-label-text-color: var(--mat-sys-on-error)
        )
    );
}

@mixin styles {
    @include -outlined;

    // Only buttons with this class
    .lh-button--danger {
        @include -danger;
    }
}
```

`styles` takes `$mode`, `plain` or `brand`, only when the word card and pages differ. `_icon-button.scss` has it, for its sizes, and `_expansion.scss`, for its line and corners.

## Rules

- **Only the overrides mixin,** such as `mat.button-overrides`. It stops the build on a wrong name. The `-base`, `-color`, `-theme` and `-density` mixins don't. One exception: `mat.strong-focus-indicators` inside a selector, for a focus ring of another colour, because no component has a token for it. It gives no error on a wrong name, so check the ring in the browser.
- **Colours as variables,** such as `var(--mat-sys-error)` or `var(--lh-gold)`. A fixed value doesn't follow later changes to the theme.
- **Classes are named `lh-<component>--<look>`** and set tokens. A class for a part of a component has one dash: `lh-autocomplete-typed`. Plain CSS only where Material has no token, with a comment that says so.
- **Overlays need the class on their panel.** Dialogs, menus and snack bars open at the end of the page, so pass it through `panelClass` or the input the component has for it.

## Adding a component

1. Look at it in Storybook with the theme alone. Often that is enough.
2. Find the names of its tokens on the Styling tab of its page in the Angular Material docs.
3. Look for sizes in rem in Material's own styles. In the plain theme they must not follow the font size of the website.
4. Add the file here and include it in `_index.scss`. If the word card may not use the component, include it only for `brand`.
5. Show each class in its story in `src/stories/material/`.
