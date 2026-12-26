# Material components

One file for each Material component that our design changes, named after it: `_button.scss`, `_form-field.scss`. If a component looks right with the theme alone, it gets no file.

`_index.scss` includes the mixin of every file here, and both themes include that.

**Not built yet:** the folder is empty. `_index.scss` comes with LH-25, and the first component with LH-26.

## What a file looks like

```scss
@use '@angular/material' as mat;
@use '../../../primitives/corner';

/// `$mode` is `plain` for the word card or `brand` for pages.
@mixin styles($mode) {
    // 1. Every button
    @include mat.button-overrides(
        (
            filled-container-shape: corner.$corner-9,
            filled-container-height: if(sass($mode == plain): 32px; else: 40px)
        )
    );

    // 2. Only buttons with this class
    .lh-button--danger {
        @include mat.button-overrides(
            (
                filled-container-color: var(--mat-sys-error),
                filled-label-text-color: var(--mat-sys-on-error)
            )
        );
    }
}
```

The numbers are examples. Use `$mode` only where the word card and pages differ.

## Rules

- **Only the overrides mixin,** such as `mat.button-overrides`. It stops the build on a wrong name. The `-base`, `-color`, `-theme` and `-density` mixins don't.
- **Colours as variables,** such as `var(--mat-sys-error)` or `var(--lh-gold)`. A fixed value doesn't follow later changes to the theme.
- **Classes are named `lh-<component>--<look>`** and set tokens. Plain CSS only where Material has no token, with a comment that says so.
- **Overlays need the class on their panel.** Dialogs, menus and snack bars open at the end of the page, so pass it through `panelClass` or the input the component has for it.

## Adding a component

1. Look at it in Storybook with the theme alone. Often that is enough.
2. Find the names of its tokens on the Styling tab of its page in the Angular Material docs.
3. Add the file here and include it in `_index.scss`.
4. Show each class in its story in `src/stories/material/`.
