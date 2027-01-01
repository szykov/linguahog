# Theme

Puts our values on Angular Material and on plain HTML. This is the only folder that decides how something looks on screen.

It is one theme with two typographies: `brand-theme` for pages and `plain-theme` for the word card. Storybook shows both.

| Place         | What it holds                                                                 |
| ------------- | ----------------------------------------------------------------------------- |
| `_index.scss` | `plain-theme` and `brand-theme`. Each puts `material/` and `custom/` together |
| `material/`   | Everything that changes Angular Material                                      |
| `custom/`     | Our own classes, for plain HTML such as headings and links                    |

`_variables-check.scss` stops the build on a typo in the colours and text values in `variables/`.

`_index.scss` sets the colour of text and chooses what differs between the two: the text styles and the files of Literata. The call to `mat.theme` is in `material/_theme.scss`.

## One theme, two typographies

|               | `plain-theme`                          | `brand-theme` |
| ------------- | -------------------------------------- | ------------- |
| For           | The word card, on other people's pages | Our own pages |
| Text sizes    | px                                     | rem           |
| Big titles    | The computer's font                    | Literata      |
| Include it on | `:host`                                | `html`        |

Nothing else differs. Both have every component, and both have light and dark. A project will include one of them, once:

```scss
@use '@linguahog/design-system/styles' as lh;

html {
    @include lh.brand-theme;
}
```

On a page it must be on `html`. Menus, dialogs, tooltips and snack bars open at the end of the page, so a theme on an element further down doesn't reach them. The lists of select and autocomplete open inside their field, so they get the theme of the field.

## What do I edit?

| To change                          | Edit                                                                                                           |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| A colour role everywhere           | `variables/_color-roles.scss`                                                                                  |
| A colour of our own everywhere     | `variables/_color.scss`                                                                                        |
| A text style everywhere            | `variables/_typescale.scss`                                                                                    |
| Corners of all Material components | `material/_corners.scss`                                                                                       |
| Shadows of all Material components | `material/_shadows.scss`                                                                                       |
| How strong hover and pressed are   | `variables/_state.scss`                                                                                        |
| The focus ring                     | `variables/_focus.scss`. On a selected button toggle and in a snack bar: their files in `material/components/` |
| One Material component everywhere  | Its file in `material/components/`                                                                             |
| One Material component, sometimes  | A class in that same file, such as `lh-button--danger`                                                         |
| Headings, text classes or links    | `custom/`                                                                                                      |
