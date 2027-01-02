# Material stories

Shows Angular Material's components with our theme, so people can see what they get and copy the markup. One folder per component, titled such as `Material/Button`:

```
button/
├── button.mdx          the docs page, written by hand
└── button.stories.ts   the examples on it
```

## What a docs page says

1. What the component is for, and when to use another one instead.
2. The stories, each with its rules right above it. Show each one once, except a story with something open, such as a list or a dialog: that would lie over the page. Also leave out a story for a narrow window, because a docs page has one width. Name both in a sentence instead.
3. The classes of ours it has, such as `lh-button--danger`, with two warnings: on a container, a class also changes every matching component inside, and a class on a parent doesn't reach an overlay.
4. If the word card may use it. It can't use overlays, such as menus, dialogs, selects and tooltips.
5. Which file to edit to change it. Don't list the tokens: the file does.
6. If our design doesn't have the component. It then shows only what the theme does, and nobody has approved the look.
7. Links to Material's guidelines and the Angular Material docs.

Keep it short. What the snippet under a story already shows needs no sentence. Don't use a Markdown table: our Storybook doesn't draw them in `.mdx`.

## Which stories

One story per kind or state, not one big grid. Use the same names in every file:

| Shows          | Names                                        |
| -------------- | -------------------------------------------- |
| The normal one | `Default`, or its kind: `Filled`, `Outlined` |
| A size         | `Small`, `Large`                             |
| A state        | `Disabled`, `Error`, `Open` for an overlay   |
| Parts of it    | `WithIcon`, `WithActions`                    |

A state that only one component has gets its own name, such as `NoMatch`. Hover, focus and pressed need no story: try them on the others.

## Writing one

- **Set `component`** in the meta, such as `component: MatButton`. ESLint asks for it.
- **Plain Material markup** in the template, which is also the snippet on the docs page. No helper that builds stories: write each one out, even when they repeat.
- **A demo component only when needed,** for state or a trigger, such as the button that opens a dialog. Keep it in the story file and don't export it. If the file gets too long for lint, move it to a file beside the story.
- **An accessible name** for everything that shows only an icon.
- **No `play` tests.** They would test Material, not our code. ESLint reports them.

Styles for a component don't go here, but in `src/styles/theme/material/components/`.
