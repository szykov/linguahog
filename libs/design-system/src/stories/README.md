# Stories

What our Storybook shows: how things look with our theme, and how to use them. Run it with `pnpm storybook`. Nothing here is exported to other projects.

| Folder         | What goes there                                     | Docs page               |
| -------------- | --------------------------------------------------- | ----------------------- |
| `foundations/` | Our values and theme, such as colour and typography | Written by hand, `.mdx` |
| `material/`    | Angular Material's components with our theme        | Generated, `autodocs`   |

`start-here.mdx` is the first page in Storybook: how to use the design system, and its rules.

Stories of our own components are not here. They sit beside the component, such as in `libs/ui`.

## Rules for every story

- **It stands alone.** Each story file has its own markup and styles, even when they repeat. Only token values may be shared, so a story can be read and changed without looking at others.
- **As little CSS as possible.** Use Material's components for the layout around an example too, such as a card.
- **Every story is a test.** It is rendered in Chromium in light and in dark, and checked for accessibility. A violation fails `pnpm check`.
- **So add only stories that show something new.** Each one runs twice.
