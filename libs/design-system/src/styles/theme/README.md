# Theme

Puts our values on Angular Material and on plain HTML. This is the only folder that decides how something looks on screen.

Storybook shows both. The word card has `plain-theme`.

| Place         | What it holds                                                                                 |
| ------------- | --------------------------------------------------------------------------------------------- |
| `_index.scss` | The two themes, `plain-theme` and `brand-theme`. Each puts `material/` and `custom/` together |
| `material/`   | Everything that changes Angular Material                                                      |
| `custom/`     | Our own classes, for plain HTML such as headings and links                                    |

`_index.scss` only chooses what differs between the two, such as the text styles, and passes it on. The call to `mat.theme` is in `material/_theme.scss`.

## Two themes

|               | `plain-theme`                          | `brand-theme` |
| ------------- | -------------------------------------- | ------------- |
| For           | The word card, on other people's pages | Our own pages |
| Text sizes    | px                                     | rem           |
| Big titles    | The computer's font                    | Literata      |
| Include it on | `:host`                                | `html`        |

Colours, corners and shadows are the same in both, and both have light and dark. Only the divider and the expansion panel differ, because on the word card they stand inside a white panel. A project will include one of them, once:

```scss
@use '@linguahog/design-system/styles' as lh;

html {
    @include lh.brand-theme;
}
```

On a page it must be on `html`. Menus, dialogs, tooltips and snack bars open at the end of the page, so a theme on an element further down doesn't reach them. The lists of select and autocomplete open inside their field, so they get the theme of the field.

## What do I edit?

| To change                          | Edit                                                                                            |
| ---------------------------------- | ----------------------------------------------------------------------------------------------- |
| A colour everywhere                | `variables/_color.scss`                                                                         |
| A text style everywhere            | `variables/_typescale.scss`                                                                     |
| Corners of all Material components | `material/_corners.scss`                                                                        |
| Shadows of all Material components | `material/_shadows.scss`                                                                        |
| How strong hover and pressed are   | `variables/_color.scss`                                                                         |
| The focus ring                     | `variables/_focus.scss`. On a selected button toggle: `material/components/_button-toggle.scss` |
| One Material component everywhere  | Its file in `material/components/`                                                              |
| One Material component, sometimes  | A class in that same file, such as `lh-button--danger`                                          |
| Headings, text classes or links    | `custom/`                                                                                       |
