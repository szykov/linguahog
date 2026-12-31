# UI

Our own Angular components that more than one project uses, such as the message box, for the word card and for pages. Run `pnpm storybook:ui` to see them.

## Does it go here?

| The code                                                          | Goes in                                   |
| ----------------------------------------------------------------- | ----------------------------------------- |
| A component of ours that at least two projects use                | Here                                      |
| An icon                                                           | Nowhere: use `@lucide/angular`, see below |
| A component of ours that one project uses                         | That project, such as `libs/card`         |
| Colours, text styles, the theme, stories of Material's components | `libs/design-system`                      |
| Plain TypeScript that needs neither Angular nor the browser       | `libs/core`                               |
| A Material component with other defaults                          | Nowhere: use Material's, with our theme   |

Start a component in the project that needs it. Move it here when a second one does.

**Icons need no component of ours.** They come from Lucide: Foundations/Icons in the design system's Storybook shows which ones, and how to use them.

A story that shows a component of ours with Material, such as the hedgehog on a dialog, goes here, beside that component.

## One folder per component

```
message-box/
├── message-box.component.ts
├── message-box.component.html
├── message-box.component.scss
├── message-box.stories.ts      examples and tests
└── message-box.mdx             when and how to use it
```

`src/index.ts` exports what other projects may use. They import nothing deeper. A folder that it doesn't export is private, such as `hedgehog-leaves/`, and needs no stories or docs page of its own.

A drawing is an `.svg` file, which its component uses as the template, such as in `hedgehog-peeking/`. Keep Angular out of that file.

## Rules

- **It must work in the word card,** if the card uses it: inside a shadow root, sizes in px, nothing loaded from a server, and no Material overlays such as menus or tooltips.
- **Colours and sizes come from the design system,** such as `var(--mat-sys-primary)` and `lh.$spacing-16`.
- **Text comes from outside,** so it can be translated: as content, or as an input when nobody sees it, such as an `aria-label`.
- **Test the behaviour** with `play` in the stories: this is our code, unlike Material's.

## Dependencies

```
card, apps  →  ui  →  design-system
```

Never the other way round: `design-system` must not import from here, not even in a story, and `ui` must not import from `card` or an app.
